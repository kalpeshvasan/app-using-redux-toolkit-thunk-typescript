import { NextResponse } from "next/server";

let todos = [
    { id: 1, title: "Learn Next.js", completed: false },
];

export async function GET() {
    return NextResponse.json(todos);
}

export async function POST(req: Request) {
    const body = await req.json();

    const newTodo = {
        id: Date.now(),
        title: body.title,
        completed: false,
    };

    todos.push(newTodo);
    return NextResponse.json(newTodo, { status: 200 });
}

export async function PUT(req: Request) {
    const body = await req.json();

    todos = todos.map((todo) =>
        todo.id === body.id ? { ...todo, completed: body.completed } : todo
    );

    return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
    const { id } = await req.json();

    todos = todos.filter((todo) => todo.id !== id);

    return NextResponse.json({ success: true });
}
