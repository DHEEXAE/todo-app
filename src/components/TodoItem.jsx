import { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const startEditing = () => {
    setDraft(todo.title)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setDraft(todo.title)
    setIsEditing(false)
  }

  const save = () => {
    const next = draft.trim()
    if (next && next !== todo.title) onEdit(todo.id, next)
    setIsEditing(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') save()
    if (event.key === 'Escape') cancelEditing()
  }

  return (
    <li className={`todo-item${todo.completed ? ' todo-item--done' : ''}`}>
      <label className="todo-item__check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={todo.completed ? `Mark "${todo.title}" as active` : `Mark "${todo.title}" as done`}
        />
        <span className="todo-item__box" aria-hidden="true" />
      </label>

      {isEditing ? (
        <input
          ref={inputRef}
          className="todo-item__edit-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
          maxLength={140}
          aria-label="Edit task"
        />
      ) : (
        <span
          className="todo-item__title"
          onDoubleClick={startEditing}
          title="Double-click to edit"
        >
          {todo.title}
        </span>
      )}

      <div className="todo-item__actions">
        {!isEditing && (
          <button
            type="button"
            className="icon-button"
            onClick={startEditing}
            aria-label={`Edit "${todo.title}"`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 20h4l10-10-4-4L4 16v4Z" />
              <path d="m13.5 6.5 4 4" />
            </svg>
          </button>
        )}
        <button
          type="button"
          className="icon-button icon-button--danger"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete "${todo.title}"`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
          </svg>
        </button>
      </div>
    </li>
  )
}
