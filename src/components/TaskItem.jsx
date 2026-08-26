import { useState } from 'react'
import { useTasks } from '../hooks/useTasks.js'

export default function TaskItem({ task }) {
  const { dispatch } = useTasks()
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(task.title)

  function handleToggle() {
    dispatch({ type: 'TOGGLE_TASK', payload: task.id })
  }

  function handleDelete() {
    dispatch({ type: 'DELETE_TASK', payload: task.id })
  }

  function handleSaveEdit() {
    const trimmed = draftTitle.trim()
    if (trimmed) {
      dispatch({ type: 'EDIT_TASK', payload: { id: task.id, title: trimmed } })
    } else {
      setDraftTitle(task.title)
    }
    setIsEditing(false)
  }

  return (
    <li className={`task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        aria-label={`Tandai ${task.title} sebagai selesai`}
      />

      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={(event) => event.key === 'Enter' && handleSaveEdit()}
          autoFocus
        />
      ) : (
        <span className="task-title" onDoubleClick={() => setIsEditing(true)}>
          {task.title}
        </span>
      )}

      <span className="task-priority-badge">{task.priority}</span>
      <button
        type="button"
        className="delete-btn"
        onClick={handleDelete}
        aria-label={`Hapus ${task.title}`}
      >
        ✕
      </button>
    </li>
  )
}
