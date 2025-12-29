import todoReducer from "@/store/todoSlice";

test("should return initial state", () => {
    expect(todoReducer(undefined, { type: "unknown" })).toEqual({
        todos: [],
        loading: false,
    });
});
