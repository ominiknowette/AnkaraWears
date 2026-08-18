export function generateTemporaryOrderReference() {
  const year = new Date().getFullYear();
  const values = new Uint32Array(1);
  window.crypto.getRandomValues(values);
  const serial = 10000 + (values[0] % 90000);
  return `AW-${year}-${serial}`;
}
