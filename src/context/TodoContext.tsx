import { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '@/lib/supabase';

export type FilterType = 'all' | 'active' | 'completed';

export type Todo = {
    id: string;
    text: string;
    completed: boolean;
    created_at: string;
    due_date: string | null;
}

type TodoContextType = {
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
    loading: boolean;
    filter: FilterType;
    setFilter: React.Dispatch<React.SetStateAction<FilterType>>;
    filteredTodos: Todo[];
    counts: { all: number; active: number; completed: number; }

}

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {

    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [filter, setFilter] = useState<FilterType>('all');

    const filteredTodos = todos.filter(todo => {
        if(filter === 'active') return !todo.completed
        if(filter === 'completed') return todo.completed
        return true
    });

    const counts = {
        all: todos.length,
        active: todos.filter(t => !t.completed).length,
        completed: todos.filter(t => t.completed).length,
    }

    useEffect(() => {
        (async () => {
            const { data } = await supabase
                .from('todos')
                .select('*')
                .order('created_at', { ascending: false });

            if (data) setTodos(data);

            setLoading(false);
        })();
    }, []);

    return (
        <TodoContext value={{ todos, setTodos, loading, filter, setFilter, filteredTodos, counts }}>
            { children }
        </TodoContext>
    )
}

export const useTodos = () => {
    const context = useContext(TodoContext);
    if(!context) throw new Error('useTodos should use inside TodoProvider');
    return context;
}