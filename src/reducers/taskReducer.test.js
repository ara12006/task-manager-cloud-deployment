import { describe, expect, it } from 'vitest'
import { taskReducer, initialState, FILTERS } from './taskReducer.js'

describe('taskReducer', () => {
  it('menambahkan tugas baru dengan judul yang valid', () => {
    const state = taskReducer(initialState, {
      type: 'ADD_TASK',
      payload: { title: 'Belajar deployment cloud', priority: 'high' },
    })

    expect(state.tasks).toHaveLength(1)
    expect(state.tasks[0]).toMatchObject({
      title: 'Belajar deployment cloud',
      priority: 'high',
      completed: false,
    })
  })

  it('mengabaikan tugas dengan judul kosong', () => {
    const state = taskReducer(initialState, {
      type: 'ADD_TASK',
      payload: { title: '   ', priority: 'normal' },
    })

    expect(state.tasks).toHaveLength(0)
  })

  it('toggle status selesai berdasarkan id', () => {
    const withTask = taskReducer(initialState, {
      type: 'ADD_TASK',
      payload: { title: 'Setup GitHub Actions', priority: 'normal' },
    })
    const taskId = withTask.tasks[0].id

    const toggled = taskReducer(withTask, { type: 'TOGGLE_TASK', payload: taskId })
    expect(toggled.tasks[0].completed).toBe(true)

    const toggledBack = taskReducer(toggled, { type: 'TOGGLE_TASK', payload: taskId })
    expect(toggledBack.tasks[0].completed).toBe(false)
  })

  it('menghapus tugas berdasarkan id', () => {
    const withTask = taskReducer(initialState, {
      type: 'ADD_TASK',
      payload: { title: 'Hapus saya', priority: 'normal' },
    })
    const taskId = withTask.tasks[0].id

    const result = taskReducer(withTask, { type: 'DELETE_TASK', payload: taskId })
    expect(result.tasks).toHaveLength(0)
  })

  it('menghapus semua tugas yang sudah selesai', () => {
    let state = taskReducer(initialState, {
      type: 'ADD_TASK',
      payload: { title: 'Tugas 1', priority: 'normal' },
    })
    state = taskReducer(state, {
      type: 'ADD_TASK',
      payload: { title: 'Tugas 2', priority: 'normal' },
    })
    state = taskReducer(state, { type: 'TOGGLE_TASK', payload: state.tasks[0].id })

    const result = taskReducer(state, { type: 'CLEAR_COMPLETED' })
    expect(result.tasks).toHaveLength(1)
    expect(result.tasks[0].title).toBe('Tugas 1')
  })

  it('mengubah filter aktif', () => {
    const result = taskReducer(initialState, { type: 'SET_FILTER', payload: FILTERS.COMPLETED })
    expect(result.filter).toBe(FILTERS.COMPLETED)
  })
})
