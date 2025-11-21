import { useState, useEffect } from 'react'
import axios from 'axios'
import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'
import { CheckCircle2 } from 'lucide-react'

const API_URL = 'http://localhost:8080/api/todos'

function App() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL)
      setTodos(response.data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  const addTodo = async (title) => {
    try {
      const response = await axios.post(API_URL, { title, completed: false })
      setTodos([...todos, response.data])
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  const toggleTodo = async (id, completed) => {
    try {
      const todoToUpdate = todos.find(t => t.id === id)
      const response = await axios.put(`${API_URL}/${id}`, { ...todoToUpdate, completed: !completed })
      setTodos(todos.map(t => t.id === id ? response.data : t))
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      setTodos(todos.filter(t => t.id !== id))
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  return (
    <div className="container">
      <h1>
        <CheckCircle2 style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
        Todo App
      </h1>
      <AddTodo onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App
