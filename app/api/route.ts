import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));
  return NextResponse.json({ success: false });
}
