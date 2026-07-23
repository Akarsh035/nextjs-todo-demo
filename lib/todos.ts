import { promises as fs } from "fs";
import path from "path";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

// Vercel's serverless functions have a read-only filesystem except /tmp.
// Locally (and on traditional servers) we read/write the checked-in file
// directly so data persists across restarts.
const SEED_FILE = path.join(process.cwd(), "data", "todos.json");
const DATA_FILE = process.env.VERCEL
  ? path.join("/tmp", "todos.json")
  : SEED_FILE;

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    // Seed /tmp from the checked-in data file on first run, if available.
    try {
      const seed = await fs.readFile(SEED_FILE, "utf-8");
      await fs.writeFile(DATA_FILE, seed, "utf-8");
    } catch {
      await fs.writeFile(DATA_FILE, "[]", "utf-8");
    }
  }
}

export async function getTodos(): Promise<Todo[]> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

async function saveTodos(todos: Todo[]): Promise<void> {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2), "utf-8");
}

export async function addTodo(text: string): Promise<Todo> {
  const todos = await getTodos();
  const todo: Todo = {
    id: Date.now().toString(),
    text,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  todos.unshift(todo);
  await saveTodos(todos);
  return todo;
}

export async function updateTodo(
  id: string,
  updates: Partial<Pick<Todo, "text" | "completed">>
): Promise<Todo | null> {
  const todos = await getTodos();
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return null;
  todos[index] = { ...todos[index], ...updates };
  await saveTodos(todos);
  return todos[index];
}

export async function deleteTodo(id: string): Promise<boolean> {
  const todos = await getTodos();
  const filtered = todos.filter((t) => t.id !== id);
  if (filtered.length === todos.length) return false;
  await saveTodos(filtered);
  return true;
}
