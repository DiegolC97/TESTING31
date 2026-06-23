/**
 * Composition Root entry for the interfaces layer.
 *
 * This is the single, intentional place where the outermost layer reaches the
 * infrastructure container to wire concrete implementations into a controller.
 * It is the framework "main" — the only file permitted to know infrastructure
 * exists. Controllers, route handlers, and components import from HERE, never
 * from infrastructure directly, keeping the dependency rule intact everywhere
 * else.
 */
// eslint-disable-next-line no-restricted-imports
import { container } from "@infrastructure/container";
import { TaskController } from "./http/controllers/TaskController";

export const taskController = new TaskController(
  container.createTask,
  container.completeTask,
  container.listTasks,
);
