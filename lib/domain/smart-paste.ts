export type SmartPasteRow = {
  name: string;
  phone: string;
  feeAmount: number | null;
  status: "ready" | "warning" | "skipped";
  warnings: string[];
};

const PHONE_RE = /\b(?:\+91[-\s]?)?([6-9]\d{9})\b/;

export function parseSmartPasteRows(rawText: string, existingPhones: string[]): SmartPasteRow[] {
  const existing = new Set(existingPhones.map(normalizePhone).filter(Boolean));
  const seen = new Set<string>();

  return rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const phoneMatch = line.match(PHONE_RE);
      const phone = phoneMatch?.[1] ?? "";
      const numericTokens = line.match(/\b\d+(?:\.\d+)?\b/g) ?? [];
      const feeToken = numericTokens
        .filter((token) => normalizePhone(token) !== phone)
        .at(-1);
      const feeAmount = feeToken ? Number(feeToken) : null;
      const warnings: string[] = [];

      if (!phone) warnings.push("Invalid phone format");
      if (phone && (existing.has(phone) || seen.has(phone))) warnings.push("Duplicate phone already exists");
      if (feeAmount === null || Number.isNaN(feeAmount)) warnings.push("Missing fee amount");

      if (phone) seen.add(phone);

      const name = line
        .replace(PHONE_RE, "")
        .replace(feeToken ?? "", "")
        .replace(/[,\t]+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim();

      return {
        name,
        phone,
        feeAmount,
        status: warnings.length ? "warning" : "ready",
        warnings,
      };
    });
}

function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 && /^[6-9]/.test(digits) ? digits : "";
}
