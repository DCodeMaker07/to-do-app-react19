import { useActionState } from 'react'
import { supabase } from '@/lib/supabase';
import { useAuth, useTodos, type Todo } from '@/context';
import { Spinner } from '../common/Spinner';
import { DateField, Input } from '@heroui/react';

type FormState = {
  error: string | null
};

export const TodoForm = () => {

  const { setTodos } = useTodos();
  const { user } = useAuth();

  const [state, formAction, isPending] = useActionState(
    async (_prevState: FormState, formData: FormData): Promise<FormState> => {
      const text = formData.get('text') as string;
      const due_date = formData.get('due_date') as string;

      if (!text.trim()) {
        return { error: 'Write a single task first' }
      }

      const { data, error } = await supabase
        .from('todos')
        .insert({ text: text.trim(), completed: false, user_id: user?.id, due_date: due_date })
        .select()
        .single();

      if (error) return { error: 'Something went wrong during insertion' }

      setTodos(prev => [data as Todo, ...prev]);

      return { error: null }

    },
    { error: null }
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">

      <div className="flex gap-2">
        <Input
          aria-label='text-input'
          name="text"
          type="text"
          placeholder="¿Qué tienes que hacer?"
          disabled={isPending}
          className="dark flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 
                     text-white placeholder-gray-500 focus:outline-none 
                     focus:border-indigo-500 transition disabled:opacity-50"
        />

        <DateField className="w-[30%] " name="due_date" aria-label='todo-due-date'>
          <DateField.Group className="dark h-12">
            <DateField.Input
              className="dark  flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 
                     text-white placeholder-gray-500 focus:outline-none 
                     focus:border-indigo-500 transition disabled:opacity-50"
            >{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
          </DateField.Group>
        </DateField>
        <button
          type="submit"
          disabled={isPending}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 
                     text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          {isPending ? (
            <Spinner />
          ) : 'Agregar'}
        </button>
      </div>


      {state.error && (
        <p className="text-red-400 text-sm pl-1">{state.error}</p>
      )}

    </form>
  )
}
