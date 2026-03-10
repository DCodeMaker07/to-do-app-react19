import { useTodos, type Todo } from "@/context/TodoContext"
import { supabase } from "@/lib/supabase"
import { useOptimistic } from "react"
import { TodoItem } from "./TodoItem"

type OptimisticAction = {
  type: 'toggle' | 'delete'
  id: string
}

export const TodoList = () => {

  const { todos, setTodos, loading } = useTodos();

  const [optimisticTodos, addOptimistic] = useOptimistic(
    todos,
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

  if (optimisticTodos.length === 0) {
    return <p className="text-gray-600 text-center">No hay tareas aún 🎉</p>
  }

  return (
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
  )
}
