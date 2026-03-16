import { useTodos, type Todo } from '@/context';
import { supabase } from '@/lib/supabase';
import { Button, DateField, Input, Label, Modal, TextField, type DateValue } from '@heroui/react';
import { parseDate } from '@internationalized/date';
import { useActionState, useState } from 'react';

type FormState = {
  error: string | null
};

type Props = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  todo: Todo;
}
export const UpdateTodoModal = ({ isOpen, setIsOpen, todo }: Props) => {
  const { setTodos } = useTodos();
  const [text, setText] = useState(todo.text)
  const [dueDate, setDueDate] = useState<DateValue | null>(
    todo.due_date ? parseDate(todo.due_date) : null
  )
  const [, formAction, isPending] = useActionState(
    async (_prevState: FormState, formData: FormData): Promise<FormState> => {

      const textStr = formData.get('homework_input') as string;
      const dueDateStr = formData.get('due_date') as string;
      
      const { error } = await supabase
        .from('todos')
        .update({ text: textStr.trim(), due_date: dueDateStr || null })
        .eq('id', todo.id)

      if (error) return { error: 'Something went wrong during update' }
      setTodos(prevState => prevState.map((t) => t.id === todo.id ? { ...t, text: textStr, due_date: dueDateStr } : t));
      setIsOpen(false);
      return { error: null }
    },
    { error: null }
  );
  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen} key="blur">
      <Modal.Backdrop
        className="bg-linear-to-t from-black/80 via-black/40 to-transparent dark:from-zinc-800/80 dark:via-zinc-800/40"
        variant="blur"
      >
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-xl bg-gray-950">
            <Modal.Header className="items-center text-center">
              <Modal.Heading>
                <p className='text-zinc-200 tracking-wider text-lg'>Update homework</p>
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className=''>
              <form action={formAction} className='flex flex-col gap-4 p-4'>
                <TextField className="w-full max-w-full" name="email" type="email">
                  <Label className='text-zinc-200 tracking-wider'>Homework</Label>
                  <Input
                    aria-label='text-input'
                    name="homework_input"
                    type="text"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="¿Qué tienes que hacer?"
                    disabled={isPending}
                    className="dark flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 
                     text-white placeholder-gray-500 focus:outline-none 
                     focus:border-indigo-500 transition disabled:opacity-50"
                  />
                </TextField>

                <DateField className="w-full" name="due_date" value={dueDate} onChange={setDueDate}>
                  <Label className='text-zinc-200 tracking-wider'>Due Date</Label>
                  <DateField.Group className="dark">
                    <DateField.Input className="dark bg-gray-800 w-full">{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
                  </DateField.Group>
                </DateField>

                <Button
                  isDisabled={isPending}
                  type="submit"
                  className="w-full bg-green-400 tracking-wider font-semibold">
                  {isPending ? 'Updating...' : 'Update'}
                </Button>
              </form>

            </Modal.Body>
            <Modal.Footer className="flex-col">
              <Button className="w-full tracking-wider font-semibold" slot="close" variant="danger">
                Close
              </Button>
            </Modal.Footer>

          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}
