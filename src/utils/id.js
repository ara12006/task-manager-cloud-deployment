// Menghasilkan ID unik untuk setiap tugas, dengan fallback jika crypto.randomUUID
// tidak tersedia di environment tertentu (mis. browser lama).
export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}
