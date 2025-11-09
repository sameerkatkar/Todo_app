"use client"

import type { Todo } from "./todo-app"
import TodoItem from "./todo-item"

interface TodoListProps {
  todos: Todo[]
  onDeleteTodo: (id: string) => void
  onToggleComplete: (id: string) => void
  onStartEditing: (todo: Todo) => void
  onSaveEdit: (id: string) => void
  onCancelEdit: () => void
  editingId: string | null
  editTitle: string
  editDescription: string
  setEditTitle: (title: string) => void
  setEditDescription: (description: string) => void
}

export default function TodoList({
  todos,
  onDeleteTodo,
  onToggleComplete,
  onStartEditing,
  onSaveEdit,
  onCancelEdit,
  editingId,
  editTitle,
  editDescription,
  setEditTitle,
  setEditDescription,
}: TodoListProps) {
  return (
    <div className="space-y-4">
      {todos.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center shadow-sm">
          <p className="text-muted-foreground text-lg">No tasks yet. Create one to get started!</p>
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isEditing={editingId === todo.id}
            editTitle={editTitle}
            editDescription={editDescription}
            onDelete={() => onDeleteTodo(todo.id)}
            onToggleComplete={() => onToggleComplete(todo.id)}
            onStartEditing={() => onStartEditing(todo)}
            onSaveEdit={() => onSaveEdit(todo.id)}
            onCancelEdit={onCancelEdit}
            setEditTitle={setEditTitle}
            setEditDescription={setEditDescription}
          />
        ))
      )}
    </div>
  )
}
