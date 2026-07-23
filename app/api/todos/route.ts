import { NextRequest, NextResponse } from "next/server";
import { addTodo, getTodos } from "@/lib/todos";

export async function GET() {
  const todos = await getTodos();
  return NextResponse.json(todos);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";

  if (!text) {
    return NextResponse.json(
      { error: "Todo text is required" },
      { status: 400 }
    );
  }

  const todo = await addTodo(text);
  return NextResponse.json(todo, { status: 201 });
}
