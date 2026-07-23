"use client";

import { useState } from "react";
import type { Todo } from "@/lib/todos";

export default function TodoApp({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      if (!res.ok) throw new Error("Failed to add todo");
      const todo: Todo = await res.json();
      setTodos((prev) => [todo, ...prev]);
      setText("");
    } catch {
      setError("Could not add todo. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleTodo(id: string, completed: boolean) {
    const prevTodos = todos;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t))
    );
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (!res.ok) throw new Error("Failed to update todo");
    } catch {
      setTodos(prevTodos);
      setError("Could not update todo. Please try again.");
    }
  }

  async function removeTodo(id: string) {
    const prevTodos = todos;
    setTodos((prev) => prev.filter((t) => t.id !== id));
    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete todo");
    } catch {
      setTodos(prevTodos);
      setError("Could not delete todo. Please try again.");
    }
  }

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <>
      {error && <div className="error-banner">{error}</div>}

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={submitting}
          aria-label="New todo text"
        />
        <button type="submit" disabled={submitting || !text.trim()}>
          Add
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="empty-state">No todos yet. Add one above to get started.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li className="todo-item" key={todo.id}>
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, todo.completed)}
                aria-label={`Mark "${todo.text}" as ${
                  todo.completed ? "incomplete" : "complete"
                }`}
              />
              <span
                className={`todo-text ${todo.completed ? "completed" : ""}`}
                onClick={() => toggleTodo(todo.id, todo.completed)}
              >
                {todo.text}
              </span>
              <button
                className="delete-btn"
                onClick={() => removeTodo(todo.id)}
                aria-label={`Delete "${todo.text}"`}
                type="button"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <div className="footer-stats">
          {remaining} of {todos.length} remaining
        </div>
      )}
    </>
  );
}
