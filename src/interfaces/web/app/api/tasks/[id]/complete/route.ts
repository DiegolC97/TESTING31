import { NextResponse } from "next/server";
import { taskController } from "@interfaces/bootstrap";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const result = await taskController.complete(params.id);
  return NextResponse.json(result.body, { status: result.status });
}
