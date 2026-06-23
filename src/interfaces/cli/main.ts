/**
 * CLI entry point — a second adapter into the same application use cases.
 * Demonstrates that interfaces are interchangeable: HTTP and CLI both call the
 * exact same use cases via the composition root.
 *
 * Run (after `npm install`):
 *   npx tsx src/interfaces/cli/main.ts add "Buy milk"
 *   npx tsx src/interfaces/cli/main.ts list
 */
import { taskController } from "@interfaces/bootstrap";

async function run(): Promise<void> {
  const [command, ...rest] = process.argv.slice(2);

  switch (command) {
    case "add": {
      const result = await taskController.create({ title: rest.join(" ") });
      console.log(JSON.stringify(result.body, null, 2));
      break;
    }
    case "complete": {
      const result = await taskController.complete(rest[0] ?? "");
      console.log(JSON.stringify(result.body, null, 2));
      break;
    }
    case "list":
    default: {
      const result = await taskController.list();
      console.log(JSON.stringify(result.body, null, 2));
      break;
    }
  }
}

void run();
