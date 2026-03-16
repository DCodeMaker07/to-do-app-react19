import { useTodos, type FilterType, type Todo } from "@/context/TodoContext"
import { supabase } from "@/lib/supabase"
import { useOptimistic } from "react"
import { TodoItem } from "./TodoItem"

type OptimisticAction = {
  type: 'toggle' | 'delete'
  id: string
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Activas', value: 'active' },
  { label: 'Completadas', value: 'completed' }
];

export const TodoList = () => {

  const { setTodos, loading, filter, setFilter, filteredTodos, counts } = useTodos();

  const [optimisticTodos, addOptimistic] = useOptimistic(
    filteredTodos,
    (current: Todo[], action: OptimisticAction) => {
      if (action.type === "toggle") {
        return current.map(t => t.id === action.id ? { ...t, completed: !t.completed } : t)
      }

      if (action.type === 'delete') {
        return current.filter(t => t.id !== action.id)
      }
      return current;
    }
  );

  async function handleToggle(todo: Todo) {

    addOptimistic({ type: "toggle", id: todo.id });

    const { error } = await supabase
      .from('todos')
      .update({ completed: !todo.completed })
      .eq('id', todo.id);

    if (!error) {
      setTodos(prev =>
        prev.map(t =>
          t.id === todo.id ? { ...t, completed: !t.completed } : t
        )
      )
    }

  }

  async function handleDelete(id: string) {
    addOptimistic({ type: 'delete', id });

    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);

    if (!error) {
      setTodos(prev => prev.filter(t => t.id !== id))
    }
  }

  if (loading) {
    return <p className="text-gray-500 text-center">Cargando tareas...</p>
  }

  return (
    <div className="flex flex-col gap-4">

      {/* Contador */}
      <div className="flex items-center justify-between px-1">
        <p className="text-gray-400 text-sm">
          <span className="text-white font-semibold">{counts.active}</span> tarea{counts.active !== 1 ? 's' : ''} pendiente{counts.active !== 1 ? 's' : ''}
        </p>
        {counts.completed > 0 && (
          <p className="text-gray-600 text-xs">
            {counts.completed} completada{counts.completed !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Filtros */}
      <div className="flex gap-2 bg-gray-800 p-1 rounded-lg">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`cursor-pointer flex-1 py-2 rounded-md text-sm font-medium transition
              ${filter === f.value
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:text-white'
              }`}
          >
            {f.label}
            <span className={`ml-1 text-xs ${filter === f.value ? 'text-indigo-200' : 'text-gray-600'}`}>
              {counts[f.value]}
            </span>
          </button>
        ))}
      </div>

      {optimisticTodos.length === 0 ? (
        <p className="text-gray-600 text-center py-8">
          {filter === 'completed' ? 'No hay tareas completadas' :
            filter === 'active' ? '¡No hay tareas pendientes!' :
              'No hay tareas aún'}
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {optimisticTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

    </div>
  )
}
