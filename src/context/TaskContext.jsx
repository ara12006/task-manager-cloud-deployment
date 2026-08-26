import { createContext, useEffect, useReducer } from 'react'
import { taskReducer, initialState } from '../reducers/taskReducer.js'
import { loadTasks, saveTasks } from '../utils/storage.js'

export const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  // Muat data tersimpan sekali saat aplikasi pertama kali dijalankan.
  useEffect(() => {
    dispatch({ type: 'LOAD_TASKS', payload: loadTasks() })
  }, [])

  // Simpan setiap perubahan daftar tugas ke localStorage (persistensi client-side).
  useEffect(() => {
    saveTasks(state.tasks)
  }, [state.tasks])

  return <TaskContext.Provider value={{ state, dispatch }}>{children}</TaskContext.Provider>
}
