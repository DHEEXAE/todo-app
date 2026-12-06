import { useMemo, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import FilterBar from './components/FilterBar'
import InstallPrompt from './components/InstallPrompt'
import ShareButton from './components/ShareButton'
import Watermark from './components/Watermark'
import { useLocalStorage } from './hooks/useLocalStorage'
import './App.css'

const FILTERS = ['all', 'active', 'completed']
const STORAGE_KEY = 'my-tasks.v1'

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default function App() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, [])
  const [filter, setFilter] = useState('all')

  const addTodo = (text) => {
    const title = text.trim()
    if (!title) return
    setTodos((prev) => [
      { id: makeId(), title, completed: false, createdAt: Date.now() },
      ...prev,
    ])
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const editTodo = (id, title) => {
    const next = title.trim()
    if (!next) return
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, title: next } : todo)),
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  const remaining = todos.filter((todo) => !todo.completed).length
  const completed = todos.length - remaining

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [todos, filter])

  const summary =
    todos.length === 0
      ? 'Nothing here yet — add your first task.'
      : `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left · ${completed} done`

  return (
    <>
      <Watermark />
      <main className="app">
        <header className="app__header">
          <div className="app__top">
            <div>
              <p className="app__eyebrow">A tiny focus tool</p>
              <h1 className="app__title">My Tasks</h1>
            </div>
            <div className="app__actions">
              <InstallPrompt />
              <ShareButton />
            </div>
          </div>
          <p className="app__summary" aria-live="polite">
            {summary}
          </p>
        </header>

        <TodoForm onAdd={addTodo} />

        <FilterBar
          filters={FILTERS}
          active={filter}
          onChange={setFilter}
          counts={{ all: todos.length, active: remaining, completed }}
        />

        <TodoList
          todos={visibleTodos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="app__footer">
          <span className="app__credit">created by DHEE</span>
          {completed > 0 && (
            <button type="button" className="link-button" onClick={clearCompleted}>
              Clear completed
            </button>
          )}
        </footer>
      </main>
    </>
  )
}
