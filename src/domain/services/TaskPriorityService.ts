import { Task } from "../entities/Task";

/**
 * Domain Service: logic that does not naturally belong to a single entity.
 * Pure business logic with zero outside dependencies.
 */
export class TaskPriorityService {
  /**
   * Orders tasks so that pending tasks come first (oldest first),
   * followed by completed tasks (newest first).
   */
  public prioritize(tasks: readonly Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      if (a.isCompleted !== b.isCompleted) {
        return a.isCompleted ? 1 : -1;
      }

      if (a.isCompleted) {
        return b.createdAt.getTime() - a.createdAt.getTime();
      }

      return a.createdAt.getTime() - b.createdAt.getTime();
    });
  }
}
