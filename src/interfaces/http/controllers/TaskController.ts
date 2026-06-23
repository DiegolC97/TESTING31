import { DomainError, TaskNotFoundError } from "@domain/errors/DomainError";
import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { CompleteTaskUseCase } from "@application/use-cases/CompleteTaskUseCase";
import { ListTasksUseCase } from "@application/use-cases/ListTasksUseCase";
import { TaskDto } from "@application/dtos/TaskDto";

export interface HttpResult<T> {
  status: number;
  body: T | { error: string };
}

/**
 * Thin HTTP controller.
 * Validates input → calls use case → serializes output.
 * Contains NO business logic. Decides HTTP status from application errors.
 *
 * Note: this controller imports domain error *types* only for status mapping,
 * which is permitted as it does not manipulate domain entities.
 */
export class TaskController {
  constructor(
    private readonly createTask: CreateTaskUseCase,
    private readonly completeTask: CompleteTaskUseCase,
    private readonly listTasks: ListTasksUseCase,
  ) {}

  public async list(): Promise<HttpResult<TaskDto[]>> {
    const tasks = await this.listTasks.execute();
    return { status: 200, body: tasks };
  }

  public async create(input: unknown): Promise<HttpResult<TaskDto>> {
    const title = this.extractTitle(input);
    if (title === null) {
      return { status: 400, body: { error: "Field 'title' is required." } };
    }

    try {
      const task = await this.createTask.execute({ title });
      return { status: 201, body: task };
    } catch (error) {
      return this.handleError(error);
    }
  }

  public async complete(id: string): Promise<HttpResult<TaskDto>> {
    if (!id) {
      return { status: 400, body: { error: "Task id is required." } };
    }

    try {
      const task = await this.completeTask.execute({ id });
      return { status: 200, body: task };
    } catch (error) {
      return this.handleError(error);
    }
  }

  /** Schema/shape validation only — never business rules. */
  private extractTitle(input: unknown): string | null {
    if (
      typeof input === "object" &&
      input !== null &&
      "title" in input &&
      typeof (input as { title: unknown }).title === "string"
    ) {
      return (input as { title: string }).title;
    }
    return null;
  }

  private handleError<T>(error: unknown): HttpResult<T> {
    if (error instanceof TaskNotFoundError) {
      return { status: 404, body: { error: error.message } };
    }
    if (error instanceof DomainError) {
      return { status: 422, body: { error: error.message } };
    }
    return { status: 500, body: { error: "Internal server error." } };
  }
}
