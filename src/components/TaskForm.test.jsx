import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskProvider } from '../context/TaskContext.jsx'
import TaskForm from './TaskForm.jsx'
import TaskList from './TaskList.jsx'

function renderWithProvider(ui) {
  return render(<TaskProvider>{ui}</TaskProvider>)
}

describe('TaskForm', () => {
  it('menambahkan tugas baru ke daftar setelah submit', async () => {
    const user = userEvent.setup()
    renderWithProvider(
      <>
        <TaskForm />
        <TaskList />
      </>,
    )

    const input = screen.getByLabelText('Judul tugas baru')
    await user.type(input, 'Deploy ke GitHub Pages')
    await user.click(screen.getByRole('button', { name: 'Tambah' }))

    expect(await screen.findByText('Deploy ke GitHub Pages')).toBeInTheDocument()
    expect(input).toHaveValue('')
  })
})
