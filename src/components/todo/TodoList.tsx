import React from "react";
import TodoItem from "./TodoItem";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos?: Todo[];
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const TodoList = ({
  todos = [
    { id: "1", text: "Learn React", completed: false },
    { id: "2", text: "Build a todo app", completed: true },
    { id: "3", text: "Master TypeScript", completed: false },
  ],
  onToggle = () => {},
  onDelete = () => {},
}: TodoListProps) => {
  return (
    <div className="w-full max-w-[600px] mx-auto bg-gray-50 rounded-lg p-4">
      <ScrollArea className="h-[800px] w-full pr-4">
        <div className="flex flex-col gap-3">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              text={todo.text}
              completed={todo.completed}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
