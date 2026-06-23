import { Task } from "../entities/Task";

/**
 * Repository interface (abstraction).
 * Describes WHAT persistence operations exist, never HOW.
 * Implemented in the infrastructure layer.
 */
export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: string): Promise<Task | null>;
  findAll(): Promise<Task[]>;
  delete(id: string): Promise<void>;
}
