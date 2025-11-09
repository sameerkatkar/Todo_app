"use client"

import { useState } from "react"
import TodoHeader from "./todo-header"
import TodoForm from "./todo-form"
import TodoList from "./todo-list"
import TodoFooter from "./todo-footer"

export interface Todo {
  id: string
  title: string
  description: string
  completed: boolean
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")

  const addTodo = (title: string, description: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
    }
    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleComplete = (id: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id)
    setEditTitle(todo.title)
    setEditDescription(todo.description)
  }

  const saveEdit = (id: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title: editTitle, description: editDescription } : todo)))
    setEditingId(null)
    setEditTitle("")
    setEditDescription("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle("")
    setEditDescription("")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TodoHeader />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        <TodoForm onAddTodo={addTodo} />
        <TodoList
          todos={todos}
          onDeleteTodo={deleteTodo}
          onToggleComplete={toggleComplete}
          onStartEditing={startEditing}
          onSaveEdit={saveEdit}
          onCancelEdit={cancelEdit}
          editingId={editingId}
          editTitle={editTitle}
          editDescription={editDescription}
          setEditTitle={setEditTitle}
          setEditDescription={setEditDescription}
        />
      </main>
      <TodoFooter />
    </div>
  )
}
