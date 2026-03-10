import { TodoForm, TodoList } from "./components/to-do";
import { TodoProvider } from "./context/TodoContext";

function App() {
  return(
    <TodoProvider>
      <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center py-16 px-4">

        <h1 className="text-4xl font-bold mb-2 text-indigo-400">
          Todo App
        </h1>

        <p className="text-gray-400 mb-10 text-sm">
          Construido con React 19 + Supabase
        </p>

        <div className="w-full max-w-lg flex flex-col gap-6">
          <TodoForm />
          <TodoList />
        </div>

      </main>
    </TodoProvider>
  );
}

export default App;