import { NextResponse } from "next/server";
import { getServerProducts, setServerProducts } from "@/lib/serverStore";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const prod = getServerProducts().find(
    (p) => p.id === params.id || p.slug === params.id
  );
  if (!prod) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(prod);
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const patch = await req.json();
    const list = getServerProducts();
    const idx = list.findIndex((p) => p.id === params.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const updated = { ...list[idx], ...patch };
    const next = [...list];
    next[idx] = updated;
    setServerProducts(next);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const next = getServerProducts().filter((p) => p.id !== params.id);
  setServerProducts(next);
  return NextResponse.json({ ok: true });
}
