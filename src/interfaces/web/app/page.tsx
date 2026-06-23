import { TaskManager } from "@/interfaces/web/components/TaskManager";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">BOILERTEST</h1>
        <p className="mt-2 text-muted-foreground">
          Next.js · React · TypeScript · Tailwind · shadcn/ui · Clean
          Architecture
        </p>
      </div>
      <TaskManager />
    </main>
  );
}
