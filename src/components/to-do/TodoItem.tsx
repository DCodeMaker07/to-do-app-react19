import { type Ref } from 'react'
import type { Todo } from '@/context/TodoContext'

type TodoItemProps = {
  todo: Todo
  onToggle: (todo: Todo) => void
  onDelete: (id: string) => void
  ref?: Ref<HTMLLIElement>
}

export const TodoItem = ({ todo, onToggle, onDelete, ref }: TodoItemProps) => {
  return (
    <li
      ref={ref}
      className='flex items-center gap-3 bg-gray-800  border border-gray-700 rounded-lg px-4 py-3 group transition'
    >
      <button
        type='button'
        onClick={() => onToggle(todo)}
        className={`w-5 h-5 rounded-full border-2 transition shrink-0 ${todo.completed ? 'bg-indigo-500 border-indigo-500' : 'border-gray-500 hover:border-indigo-400'}`}
      >
        {todo.completed && (
          <span>
            ✓
          </span>
        )}

      </button>

      <span
        className={`flex-1 text-sm transition ${todo.completed ? 'line-through text-gray-500' : 'text-gray-100'}`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition text-lg leading-none cursor-pointer"
      >
        x
      </button>
    </li>
  )
}
