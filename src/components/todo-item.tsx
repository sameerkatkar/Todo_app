"use client"

import type { Todo } from "./todo-app"
import { Button } from "@/components/ui/button"

interface TodoItemProps {
  todo: Todo
  isEditing: boolean
  editTitle: string
  editDescription: string
  onDelete: () => void
  onToggleComplete: () => void
  onStartEditing: () => void
  onSaveEdit: () => void
  onCancelEdit: () => void
  setEditTitle: (title: string) => void
  setEditDescription: (description: string) => void
}

export default function TodoItem({
  todo,
  isEditing,
  editTitle,
  editDescription,
  onDelete,
  onToggleComplete,
  onStartEditing,
  onSaveEdit,
  onCancelEdit,
  setEditTitle,
  setEditDescription,
}: TodoItemProps) {
  if (isEditing) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <div className="space-y-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none h-20"
          />
          <div className="flex gap-2 justify-end">
            <Button onClick={onCancelEdit} variant="outline">
              Cancel
            </Button>
            <Button onClick={onSaveEdit}>Save</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`bg-card border border-border rounded-lg p-6 shadow-sm transition-all ${
        todo.completed ? "opacity-60" : ""
      }`}
    >
      <div className="flex gap-4 items-start">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggleComplete}
          className="mt-1 w-5 h-5 accent-primary cursor-pointer rounded"
          aria-label={`Mark ${todo.title} as ${todo.completed ? "incomplete" : "complete"}`}
        />
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold ${
              todo.completed ? "line-through text-muted-foreground" : "text-foreground"
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && <p className="text-sm mt-2 text-muted-foreground">{todo.description}</p>}
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button
            onClick={onStartEditing}
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
            aria-label={`Edit ${todo.title}`}
          >
            Edit
          </Button>
          <Button
            onClick={onDelete}
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
            aria-label={`Delete ${todo.title}`}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}
