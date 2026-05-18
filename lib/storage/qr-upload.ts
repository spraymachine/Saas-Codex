export function getQrStoragePath(studioId: string, fileName: string) {
  const safeName = fileName.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  return `${studioId}/payment-qr/${Date.now()}-${safeName}`;
}
