import { Task } from "@domain/entities/Task";
import { TaskRepository } from "@domain/repositories/TaskRepository";

/**
 * Infrastructure implementation of the TaskRepository domain interface.
 *
 * Uses an in-memory map for the boilerplate. Swap this out for a DB-backed
 * implementation (Prisma, Drizzle, etc.) without touching domain/application.
 *
 * A module-level singleton store keeps data alive across requests in dev.
 */
const store = new Map<string, ReturnType<Task["toSnapshot"]>>();

export class InMemoryTaskRepository implements TaskRepository {
  public async save(task: Task): Promise<void> {
    store.set(task.id, task.toSnapshot());
  }

  public async findById(id: string): Promise<Task | null> {
    const snapshot = store.get(id);
    return snapshot ? Task.fromSnapshot(snapshot) : null;
  }

  public async findAll(): Promise<Task[]> {
    return Array.from(store.values()).map((snapshot) =>
      Task.fromSnapshot(snapshot),
    );
  }

  public async delete(id: string): Promise<void> {
    store.delete(id);
  }
}
