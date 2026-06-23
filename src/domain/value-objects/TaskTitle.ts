import { ValidationError } from "../errors/DomainError";

/**
 * Value Object: TaskTitle
 * Immutable, equality by value. Enforces its own invariants.
 */
export class TaskTitle {
  public static readonly MAX_LENGTH = 120;
  public static readonly MIN_LENGTH = 1;

  private readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  public static create(raw: string): TaskTitle {
    const trimmed = raw.trim();

    if (trimmed.length < TaskTitle.MIN_LENGTH) {
      throw new ValidationError("Task title must not be empty.");
    }

    if (trimmed.length > TaskTitle.MAX_LENGTH) {
      throw new ValidationError(
        `Task title must be at most ${TaskTitle.MAX_LENGTH} characters.`,
      );
    }

    return new TaskTitle(trimmed);
  }

  public toString(): string {
    return this.value;
  }

  public equals(other: TaskTitle): boolean {
    return this.value === other.value;
  }
}
