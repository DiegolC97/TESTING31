/**
 * Base class for all domain-level errors.
 * Infrastructure/application errors must be translated into these
 * before they cross layer boundaries.
 */
export abstract class DomainError extends Error {
  protected constructor(message: string) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) {
    super(message);
  }
}

export class TaskNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Task with id "${id}" was not found.`);
  }
}
