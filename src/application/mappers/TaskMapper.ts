import { Task } from "@domain/entities/Task";
import { TaskDto } from "../dtos/TaskDto";

/** Maps domain entities to DTOs that cross the application boundary. */
export const TaskMapper = {
  toDto(task: Task): TaskDto {
    const snapshot = task.toSnapshot();
    return {
      id: snapshot.id,
      title: snapshot.title,
      status: snapshot.status,
      createdAt: snapshot.createdAt.toISOString(),
    };
  },

  toDtoList(tasks: readonly Task[]): TaskDto[] {
    return tasks.map((task) => TaskMapper.toDto(task));
  },
};
