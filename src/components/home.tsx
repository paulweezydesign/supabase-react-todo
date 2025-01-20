import React, { useState, useEffect } from "react";
import TodoInput from "./todo/TodoInput";
import TodoList from "./todo/TodoList";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const Home = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos
      ? JSON.parse(savedTodos)
      : [
          { id: "1", text: "Learn React", completed: false },
          { id: "2", text: "Build a todo app", completed: true },
          { id: "3", text: "Master TypeScript", completed: false },
        ];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-[600px] space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Todo List
        </h1>
        <TodoInput onAdd={handleAddTodo} />
        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </div>
    </div>
  );
};

export default Home;
