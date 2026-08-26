import { useMemo } from 'react'
import { useTasks } from '../hooks/useTasks.js'
import { FILTERS } from '../reducers/taskReducer.js'
import TaskItem from './TaskItem.jsx'

export default function TaskList() {
  const { state } = useTasks()

  const visibleTasks = useMemo(() => {
    switch (state.filter) {
      case FILTERS.ACTIVE:
        return state.tasks.filter((task) => !task.completed)
      case FILTERS.COMPLETED:
        return state.tasks.filter((task) => task.completed)
      default:
        return state.tasks
    }
  }, [state.tasks, state.filter])

  if (visibleTasks.length === 0) {
    return <p className="empty-state">Tidak ada tugas untuk ditampilkan.</p>
  }

  return (
    <ul className="task-list">
      {visibleTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
