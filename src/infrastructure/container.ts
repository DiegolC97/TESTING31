import { TaskPriorityService } from "@domain/services/TaskPriorityService";
import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { CompleteTaskUseCase } from "@application/use-cases/CompleteTaskUseCase";
import { ListTasksUseCase } from "@application/use-cases/ListTasksUseCase";
import { InMemoryTaskRepository } from "./persistence/InMemoryTaskRepository";
import { CryptoIdGenerator } from "./services/CryptoIdGenerator";

/**
 * Composition Root.
 *
 * The ONE place where concrete infrastructure implementations are wired
 * into application use cases. Interfaces import use cases from here so they
 * never depend on infrastructure directly.
 */
const taskRepository = new InMemoryTaskRepository();
const idGenerator = new CryptoIdGenerator();
const priorityService = new TaskPriorityService();

export const container = {
  createTask: new CreateTaskUseCase(taskRepository, idGenerator),
  completeTask: new CompleteTaskUseCase(taskRepository),
  listTasks: new ListTasksUseCase(taskRepository, priorityService),
} as const;

export type Container = typeof container;
