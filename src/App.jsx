import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskList from './components/TaskList.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <TaskForm />
        <FilterBar />
        <TaskList />
      </main>
      <Footer />
    </div>
  )
}
