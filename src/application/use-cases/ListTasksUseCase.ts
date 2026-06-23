import { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskPriorityService } from "@domain/services/TaskPriorityService";
import { TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/** Use Case: List all tasks, ordered by domain priority rules. */
export class ListTasksUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly priorityService: TaskPriorityService,
  ) {}

  public async execute(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findAll();
    const ordered = this.priorityService.prioritize(tasks);
    return TaskMapper.toDtoList(ordered);
  }
}
