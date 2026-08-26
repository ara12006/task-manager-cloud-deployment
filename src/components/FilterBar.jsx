import { useTasks } from '../hooks/useTasks.js'
import { FILTERS } from '../reducers/taskReducer.js'

const FILTER_LABELS = {
  [FILTERS.ALL]: 'Semua',
  [FILTERS.ACTIVE]: 'Aktif',
  [FILTERS.COMPLETED]: 'Selesai',
}

export default function FilterBar() {
  const { state, dispatch } = useTasks()
  const activeCount = state.tasks.filter((task) => !task.completed).length
  const completedCount = state.tasks.length - activeCount

  return (
    <div className="filter-bar">
      <span className="task-stats">
        {activeCount} aktif &middot; {completedCount} selesai
      </span>

      <div className="filter-buttons">
        {Object.values(FILTERS).map((filter) => (
          <button
            key={filter}
            type="button"
            className={state.filter === filter ? 'active' : ''}
            onClick={() => dispatch({ type: 'SET_FILTER', payload: filter })}
          >
            {FILTER_LABELS[filter]}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="clear-btn"
        onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
        disabled={completedCount === 0}
      >
        Hapus yang selesai
      </button>
    </div>
  )
}
