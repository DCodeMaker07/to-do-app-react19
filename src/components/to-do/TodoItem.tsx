import { useState, type Ref } from 'react'
import type { Todo } from '@/context/TodoContext'
import { Button } from '@heroui/react'
import { getDueDateStatus } from '@/helpers/TodoDate'
import { UpdateTodoModal } from './UpdateTodoModal'

type TodoItemProps = {
  todo: Todo
  onToggle: (todo: Todo) => void
  onDelete: (id: string) => void
  ref?: Ref<HTMLLIElement>
}

export const TodoItem = ({ todo, onToggle, onDelete, ref }: TodoItemProps) => {
  const [openUpdateModal, setOpenUpdateModal] = useState<boolean>(false);
  const dueDateStatus = todo.due_date ? getDueDateStatus(todo.due_date) : null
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
          <span className='flex justify-center items-center text-xs'>
            ✓
          </span>
        )}

      </button>

      <div className="flex-1 flex flex-col gap-0 5">
        <span
          className={`flex-1 text-sm transition ${todo.completed ? 'line-through text-gray-500' : 'text-gray-100'}`}
        >
          {todo.text}
        </span>

        {dueDateStatus && !todo.completed && (
          <span className={`text-xs ${dueDateStatus.class}`}>
            { dueDateStatus.label }
          </span>
        )}
      </div>

      <Button
        className={'bg-[#F59E0B] w-[2.3rem]'}
        onPress={() => setOpenUpdateModal(!openUpdateModal)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" d="M5 18.08V19h.92l9.06-9.06l-.92-.92z" opacity="0.3" /><path fill="#fff" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM5.92 19H5v-.92l9.06-9.06l.92.92zM20.71 5.63l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83l3.75 3.75l1.83-1.83a.996.996 0 0 0 0-1.41" /></svg>
      </Button>
      <Button
        onPress={() => onDelete(todo.id)}
        isIconOnly variant="danger"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="1.5" d="M9.17 4a3.001 3.001 0 0 1 5.66 0m5.67 2h-17m14.874 9.4c-.177 2.654-.266 3.981-1.131 4.79s-2.195.81-4.856.81h-.774c-2.66 0-3.99 0-4.856-.81c-.865-.809-.953-2.136-1.13-4.79l-.46-6.9m13.666 0l-.2 3M9.5 11l.5 5m4.5-5l-.5 5" /></svg>
      </Button>

      <UpdateTodoModal isOpen={openUpdateModal} setIsOpen={setOpenUpdateModal} todo={todo} />
    </li>
  )
}
