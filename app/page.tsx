import { getTodos } from "@/lib/todos";
import TodoApp from "./components/TodoApp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const initialTodos = await getTodos();

  return (
    <main className="container">
      <div className="header">
        <h1>Todo</h1>
        <p>A simple full-stack todo app backed by a local JSON file</p>
      </div>
      <div className="card">
        <TodoApp initialTodos={initialTodos} />
      </div>
    </main>
  );
}
