# BOILERTEST

A production-ready boilerplate built with **Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui**, organized around a strict **Clean Architecture**.

It ships with a small but complete vertical slice — a Task feature — that demonstrates how a request flows through every layer without ever violating the dependency rule.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript** (strict mode)
- **Tailwind CSS** + **shadcn/ui** components
- **ESLint** + **Prettier** with layer-boundary enforcement

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000
```

Other scripts:

```bash
npm run build        # Production build
npm run start        # Run the production build
npm run lint         # ESLint (enforces architecture boundaries)
npm run typecheck    # tsc --noEmit
npm run format       # Prettier write
```

There is also a CLI adapter that calls the same use cases as the web app:

```bash
npx tsx src/interfaces/cli/main.ts add "Write the docs"
npx tsx src/interfaces/cli/main.ts list
```

## Clean Architecture

Dependencies point **inward only**:

```
interfaces ─▶ application ─▶ domain
infrastructure ─▶ application ─▶ domain
domain ─▶ (nothing)
```

The contract is enforced three ways:

1. `CLAUDE.md` files in each layer (human + agent guidance)
2. `architecture.json` (machine-readable layer rules)
3. ESLint `no-restricted-imports` rules in `.eslintrc.json`

### Layers

| Layer | Path | Responsibility |
| --- | --- | --- |
| **Domain** | `src/domain/` | Entities, Value Objects, Domain Services, Repository **interfaces**, domain errors. Pure business logic. Imports nothing from outside itself. |
| **Application** | `src/application/` | Use Cases (`execute(dto)`), DTOs, Mappers. Orchestrates the domain. Imports only from `domain`. |
| **Infrastructure** | `src/infrastructure/` | Concrete implementations of domain interfaces (repositories, ID generation) and the composition root. All I/O lives here. |
| **Interfaces** | `src/interfaces/` | HTTP controllers, Next.js route handlers, React UI, and a CLI. Translates external input into use case calls. Contains no business logic. |

### How the Task feature is wired

```
domain/
├── entities/Task.ts                  Entity (identity + invariants)
├── value-objects/TaskTitle.ts        Value Object (validates itself)
├── services/TaskPriorityService.ts   Domain Service (ordering rules)
├── services/IdGenerator.ts           Domain interface
├── repositories/TaskRepository.ts    Repository interface (WHAT, not HOW)
└── errors/DomainError.ts             Domain errors

application/
├── dtos/TaskDto.ts                   Input/output contracts
├── mappers/TaskMapper.ts             Entity → DTO
└── use-cases/
    ├── CreateTaskUseCase.ts          execute(CreateTaskDto)
    ├── CompleteTaskUseCase.ts        execute(CompleteTaskDto)
    └── ListTasksUseCase.ts           execute()

infrastructure/
├── persistence/InMemoryTaskRepository.ts   implements TaskRepository
├── services/CryptoIdGenerator.ts           implements IdGenerator
└── container.ts                            Composition Root (DI wiring)

interfaces/
├── bootstrap.ts                      Wires container → controller (the one
│                                     place allowed to touch infrastructure)
├── http/controllers/TaskController.ts  Thin controller
├── cli/main.ts                       CLI adapter
└── web/                              Next.js App Router + shadcn/ui UI
```

### The Composition Root

`src/infrastructure/container.ts` is the **only** place where concrete
implementations are bound to use cases. `src/interfaces/bootstrap.ts` is the
single, documented bridge that imports the container — every other interface
file (controllers, route handlers, components) imports from `bootstrap`,
keeping the dependency rule intact.

### Swapping infrastructure

To move from the in-memory store to a real database, implement
`TaskRepository` (and optionally `IdGenerator`) in `src/infrastructure/`, then
update `container.ts`. **No domain, application, or interface code changes.**

## Project conventions

- `domain` must never import `application`, `infrastructure`, or `interfaces`.
- `application` must never import `infrastructure` or `interfaces`.
- `interfaces` must never import `infrastructure` directly (use the composition root).
- `any` is forbidden — model contracts explicitly.
- Controllers stay thin: validate → call use case → serialize.
