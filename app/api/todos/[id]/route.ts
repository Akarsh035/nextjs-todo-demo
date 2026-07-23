import { NextRequest, NextResponse } from "next/server";
import { deleteTodo, updateTodo } from "@/lib/todos";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const updates: { text?: string; completed?: boolean } = {};

  if (typeof body?.text === "string") updates.text = body.text.trim();
  if (typeof body?.completed === "boolean") updates.completed = body.completed;

  const todo = await updateTodo(id, updates);

  if (!todo) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  return NextResponse.json(todo);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const ok = await deleteTodo(id);

  if (!ok) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
