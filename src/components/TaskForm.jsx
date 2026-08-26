import { useState } from 'react'
import { useTasks } from '../hooks/useTasks.js'

export default function TaskForm() {
  const { dispatch } = useTasks()
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('normal')

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    dispatch({ type: 'ADD_TASK', payload: { title, priority } })
    setTitle('')
    setPriority('normal')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tambah tugas baru..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        aria-label="Judul tugas baru"
      />
      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        aria-label="Prioritas tugas"
      >
        <option value="low">Rendah</option>
        <option value="normal">Normal</option>
        <option value="high">Tinggi</option>
      </select>
      <button type="submit">Tambah</button>
    </form>
  )
}
