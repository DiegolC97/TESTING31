/** Output contract for a Task. Use cases return DTOs, never domain entities. */
export interface TaskDto {
  readonly id: string;
  readonly title: string;
  readonly status: "pending" | "completed";
  readonly createdAt: string;
}

/** Input contract for creating a task. */
export interface CreateTaskDto {
  readonly title: string;
}

/** Input contract for completing a task. */
export interface CompleteTaskDto {
  readonly id: string;
}
