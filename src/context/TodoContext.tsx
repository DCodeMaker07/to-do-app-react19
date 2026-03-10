import { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '@/lib/supabase';

export type Todo = {
    id: string;
    text: string;
    completed: boolean;
    created_at: string;
}

type TodoContextType = {
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
    loading: boolean;
}

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {

    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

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
        <TodoContext value={{ todos, setTodos, loading }}>
            { children }
        </TodoContext>
    )
}

export const useTodos = () => {
    const context = useContext(TodoContext);
    if(!context) throw new Error('useTodos should use inside TodoProvider');
    return context;
}