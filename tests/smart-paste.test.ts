import { describe, expect, it } from "vitest";
import { parseSmartPasteRows } from "@/lib/domain/smart-paste";

describe("parseSmartPasteRows", () => {
  it("parses names phones and fee amounts", () => {
    const rows = parseSmartPasteRows("Aarav Shah, 9876543210, 2500\nMira Rao 9123456780 3000", []);

    expect(rows).toEqual([
      { name: "Aarav Shah", phone: "9876543210", feeAmount: 2500, status: "ready", warnings: [] },
      { name: "Mira Rao", phone: "9123456780", feeAmount: 3000, status: "ready", warnings: [] },
    ]);
  });

  it("warns on duplicates invalid phones and missing fees", () => {
    const rows = parseSmartPasteRows("Aarav Shah, 98765\nAarav Shah, 9876543210", ["9876543210"]);

    expect(rows[0].warnings).toContain("Invalid phone format");
    expect(rows[0].warnings).toContain("Missing fee amount");
    expect(rows[1].warnings).toContain("Duplicate phone already exists");
  });
});
