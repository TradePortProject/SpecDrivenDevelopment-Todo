import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:3001'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  useEffect(() => {
    fetch(`${API}/todos`)
      .then(r => r.json())
      .then(setTodos)
  }, [])

  function handleAdd(e) {
    e.preventDefault()
    if (!input.trim()) return
    fetch(`${API}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input.trim() }),
    })
      .then(r => r.json())
      .then(todo => {
        setTodos(prev => [...prev, todo])
        setInput('')
      })
  }

  function handleToggle(id) {
    fetch(`${API}/todos/${id}`, { method: 'PATCH' })
      .then(r => r.json())
      .then(updated => setTodos(prev => prev.map(t => t.id === id ? updated : t)))
  }

  function handleDelete(id) {
    fetch(`${API}/todos/${id}`, { method: 'DELETE' })
      .then(() => setTodos(prev => prev.filter(t => t.id !== id)))
  }

  return (
    <div className="app">
      <h1>Todo App</h1>

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 && (
          <li className="empty-state">No todos yet. Add one above!</li>
        )}
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo.id)}
            />
            <span className={`title${todo.completed ? ' completed' : ''}`}>
              {todo.title}
            </span>
            <button className="delete-btn" onClick={() => handleDelete(todo.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
