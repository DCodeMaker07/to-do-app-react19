import { AuthForm } from "./components/auth/AuthForm";
import { Navbar, Spinner } from "./components/common";
import { TodoForm, TodoList } from "./components/to-do";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { TodoProvider } from "./context/TodoContext";

function AppContent() {
  const { user, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <Spinner /> Loading...
      </div>
    )
  }

  if (!user) {
    return <AuthForm />
  }

  return (
    <TodoProvider>
      <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center py-16 px-4">

        { user && <Navbar user={user} signOut={signOut} /> }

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

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App;