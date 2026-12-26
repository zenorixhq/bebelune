import { NextResponse } from "next/server";
import { getServerCategories, setServerCategories } from "@/lib/serverStore";
import { Category } from "@/types/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getServerCategories());
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as Category[];
    if (!Array.isArray(body)) {
      return NextResponse.json({ error: "Expected array" }, { status: 400 });
    }
    setServerCategories(body);
    return NextResponse.json(body);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
