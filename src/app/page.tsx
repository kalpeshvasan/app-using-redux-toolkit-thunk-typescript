"use client";

import { useEffect, useState } from "react";
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "@/store/todoSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export default function TodoPage() {
  const dispatch = useAppDispatch();
  const { todos } = useAppSelector((state) => state.todos);
  const [title, setTitle] = useState("");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          ✅ Todo App
        </h1>

        {/* Add Todo */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Add new todo..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 transition"
            onClick={() => {
              if (!title.trim()) return;
              dispatch(addTodo(title));
              setTitle("");
            }}
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg hover:shadow transition"
            >
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    dispatch(
                      updateTodo({
                        id: todo.id,
                        completed: !todo.completed,
                      })
                    )
                  }
                  className="accent-blue-600"
                />
                <span
                  className={`${todo.completed
                    ? "line-through text-gray-400"
                    : ""
                    }`}
                >
                  {todo.title}
                </span>
              </label>

              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="text-red-500 hover:text-red-700"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="text-center text-gray-400 mt-4">
            No todos yet 🎉
          </p>
        )}
      </div>
    </main>
  );
}
