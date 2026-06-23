import { TaskTitle } from "../value-objects/TaskTitle";

export type TaskStatus = "pending" | "completed";

export interface TaskSnapshot {
  readonly id: string;
  readonly title: string;
  readonly status: TaskStatus;
  readonly createdAt: Date;
}

/**
 * Entity: Task
 * Has identity (id) and a lifecycle. Protects its own invariants.
 */
export class Task {
  private readonly _id: string;
  private _title: TaskTitle;
  private _status: TaskStatus;
  private readonly _createdAt: Date;

  private constructor(
    id: string,
    title: TaskTitle,
    status: TaskStatus,
    createdAt: Date,
  ) {
    this._id = id;
    this._title = title;
    this._status = status;
    this._createdAt = createdAt;
  }

  /** Factory for creating a brand-new task. */
  public static create(id: string, title: string): Task {
    return new Task(id, TaskTitle.create(title), "pending", new Date());
  }

  /** Factory for rehydrating a task from persistence. */
  public static fromSnapshot(snapshot: TaskSnapshot): Task {
    return new Task(
      snapshot.id,
      TaskTitle.create(snapshot.title),
      snapshot.status,
      snapshot.createdAt,
    );
  }

  public complete(): void {
    this._status = "completed";
  }

  public rename(newTitle: string): void {
    this._title = TaskTitle.create(newTitle);
  }

  public get id(): string {
    return this._id;
  }

  public get title(): string {
    return this._title.toString();
  }

  public get status(): TaskStatus {
    return this._status;
  }

  public get createdAt(): Date {
    return this._createdAt;
  }

  public get isCompleted(): boolean {
    return this._status === "completed";
  }

  public toSnapshot(): TaskSnapshot {
    return {
      id: this._id,
      title: this._title.toString(),
      status: this._status,
      createdAt: this._createdAt,
    };
  }
}
