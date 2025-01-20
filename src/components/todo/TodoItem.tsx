import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const TodoItem = ({
  id = "1",
  text = "Sample todo item",
  completed = false,
  onToggle = () => {},
  onDelete = () => {},
}: TodoItemProps) => {
  return (
    <div className="flex items-center justify-between w-full p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex items-center gap-3 flex-1">
        <Checkbox
          id={`todo-${id}`}
          checked={completed}
          onCheckedChange={() => onToggle(id)}
        />
        <label
          htmlFor={`todo-${id}`}
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer",
            completed && "line-through text-gray-500",
          )}
        >
          {text}
        </label>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => onDelete(id)}
      >
        <Trash2 className="h-4 w-4 text-gray-500 hover:text-red-500" />
      </Button>
    </div>
  );
};

export default TodoItem;
