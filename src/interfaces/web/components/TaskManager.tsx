"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";

import { Button } from "@/interfaces/web/components/ui/button";
import { Input } from "@/interfaces/web/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/interfaces/web/components/ui/card";
import { cn } from "@/interfaces/web/lib/utils";

interface TaskView {
  id: string;
  title: string;
  status: "pending" | "completed";
  createdAt: string;
}

export function TaskManager() {
  const [tasks, setTasks] = useState<TaskView[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const res = await fetch("/api/tasks");
    if (res.ok) {
      setTasks((await res.json()) as TaskView[]);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function addTask(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Failed to create task.");
        return;
      }
      setTitle("");
      await refresh();
    } finally {
      setLoading(false);
    }
  }

  async function completeTask(id: string) {
    await fetch(`/api/tasks/${id}/complete`, { method: "POST" });
    await refresh();
  }

  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle>Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={addTask} className="flex gap-2">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs doing?"
            aria-label="Task title"
          />
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add"}
          </Button>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <ul className="divide-y">
          {tasks.length === 0 && (
            <li className="py-6 text-center text-sm text-muted-foreground">
              No tasks yet. Add one above.
            </li>
          )}
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between py-3"
            >
              <span
                className={cn(
                  "text-sm",
                  task.status === "completed" &&
                    "text-muted-foreground line-through",
                )}
              >
                {task.title}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => completeTask(task.id)}
                disabled={task.status === "completed"}
                aria-label="Complete task"
              >
                {task.status === "completed" ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                ) : (
                  <Circle className="h-5 w-5" />
                )}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
