import { generateId } from '../utils/id.js'

export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
}

export const initialState = {
  tasks: [],
  filter: FILTERS.ALL,
}

export function taskReducer(state, action) {
  switch (action.type) {
    case 'LOAD_TASKS':
      return { ...state, tasks: action.payload ?? [] }

    case 'ADD_TASK': {
      const title = action.payload.title.trim()
      if (!title) return state
      const newTask = {
        id: generateId(),
        title,
        priority: action.payload.priority || 'normal',
        completed: false,
        createdAt: new Date().toISOString(),
      }
      return { ...state, tasks: [newTask, ...state.tasks] }
    }

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task,
        ),
      }

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      }

    case 'EDIT_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, title: action.payload.title } : task,
        ),
      }

    case 'CLEAR_COMPLETED':
      return { ...state, tasks: state.tasks.filter((task) => !task.completed) }

    case 'SET_FILTER':
      return { ...state, filter: action.payload }

    default:
      return state
  }
}
