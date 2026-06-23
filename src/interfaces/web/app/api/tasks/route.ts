import { NextResponse } from "next/server";
import { taskController } from "@interfaces/bootstrap";

/**
 * Route handler — adapter between Next.js HTTP and the TaskController.
 * No business logic: delegate to the controller, then serialize.
 */
export async function GET() {
  const result = await taskController.list();
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(request: Request) {
  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const result = await taskController.create(body);
  return NextResponse.json(result.body, { status: result.status });
}
