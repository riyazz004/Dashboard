import { CheckCircle2, Circle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { todos as initialTodos } from "@/lib/data";

const priorityVariant = { high: "destructive", medium: "warning", low: "secondary" };

export default function TodoList() {
  const todos = initialTodos;
  const doneCount = todos.filter((t) => t.completed).length;
  const ratio = todos.length ? doneCount / todos.length : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Tasks</CardTitle>
          <span className="text-sm text-zinc-500">
            {doneCount}/{todos.length} completed
          </span>
        </div>
        <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-1.5 mt-2">
          <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${ratio * 100}%` }} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 group">
              <span className="shrink-0">
                {todo.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-indigo-600" />
                ) : (
                  <Circle className="h-5 w-5 text-zinc-300 dark:text-zinc-600" />
                )}
              </span>
              <span
                className={[
                  "flex-1 text-sm",
                  todo.completed
                    ? "line-through text-zinc-400"
                    : "text-zinc-700 dark:text-zinc-200",
                ].join(" ")}
              >
                {todo.title}
              </span>
              <Badge variant={priorityVariant[todo.priority]}>{todo.priority}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
