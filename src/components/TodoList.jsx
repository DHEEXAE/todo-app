import TodoItem from './TodoItem'

const EMPTY_STATES = {
  all: 'Your list is empty. Add a task above to get started.',
  active: 'No active tasks. Nicely done.',
  completed: 'Nothing completed yet — finish a task to see it here.',
}

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return <p className="todo-list__empty">{EMPTY_STATES[filter] ?? EMPTY_STATES.all}</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
