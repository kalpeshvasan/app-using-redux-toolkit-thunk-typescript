import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

interface TodoState {
    todos: Todo[];
    loading: boolean;
}

const initialState: TodoState = {
    todos: [],
    loading: false,
};

// GET
export const fetchTodos = createAsyncThunk("todos/fetch", async () => {
    const res = await fetch("/api/todos");
    return (await res.json()) as Todo[];
});

// POST
export const addTodo = createAsyncThunk(
    "todos/add",
    async (title: string) => {
        const res = await fetch("/api/todos", {
            method: "POST",
            body: JSON.stringify({ title }),
        });
        return (await res.json()) as Todo;
    }
);

// PUT
export const updateTodo = createAsyncThunk(
    "todos/update",
    async ({ id, completed }: { id: number; completed: boolean }) => {
        await fetch("/api/todos", {
            method: "PUT",
            body: JSON.stringify({ id, completed }),
        });
        return { id, completed };
    }
);

// DELETE
export const deleteTodo = createAsyncThunk(
    "todos/delete",
    async (id: number) => {
        await fetch("/api/todos", {
            method: "DELETE",
            body: JSON.stringify({ id }),
        });
        return id;
    }
);

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.todos = action.payload;
            })
            .addCase(addTodo.fulfilled, (state, action) => {
                state.todos.push(action.payload);
            })
            .addCase(updateTodo.fulfilled, (state, action) => {
                const todo = state.todos.find(t => t.id === action.payload.id);
                if (todo) todo.completed = action.payload.completed;
            })
            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.todos = state.todos.filter(t => t.id !== action.payload);
            });
    },
});

export default todoSlice.reducer;
