import { Task } from "@domain/entities/Task";
import { TaskRepository } from "@domain/repositories/TaskRepository";
import { IdGenerator } from "@domain/services/IdGenerator";
import { CreateTaskDto, TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * Use Case: Create a new task.
 * Receives its dependencies via constructor (DI) and exposes execute(dto).
 */
export class CreateTaskUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly idGenerator: IdGenerator,
  ) {}

  public async execute(dto: CreateTaskDto): Promise<TaskDto> {
    const task = Task.create(this.idGenerator.next(), dto.title);
    await this.taskRepository.save(task);
    return TaskMapper.toDto(task);
  }
}
