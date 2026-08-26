// Lapisan persistensi client-side: menyimpan/memuat data tugas dari localStorage
// milik browser, sehingga state tetap ada walau halaman di-refresh atau ditutup.
const STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY || 'task_manager_tasks_v1'

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (error) {
    console.warn('Gagal memuat data tugas dari localStorage:', error)
    return []
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.warn('Gagal menyimpan data tugas ke localStorage:', error)
  }
}
