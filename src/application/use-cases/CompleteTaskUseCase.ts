import { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskNotFoundError } from "@domain/errors/DomainError";
import { CompleteTaskDto, TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/** Use Case: Mark a task as completed. */
export class CompleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  public async execute(dto: CompleteTaskDto): Promise<TaskDto> {
    const task = await this.taskRepository.findById(dto.id);

    if (!task) {
      throw new TaskNotFoundError(dto.id);
    }

    task.complete();
    await this.taskRepository.save(task);

    return TaskMapper.toDto(task);
  }
}
