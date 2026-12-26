import { NextResponse } from "next/server";
import { getServerOrders, setServerOrders } from "@/lib/serverStore";
import { Order, OrderStatus } from "@/types/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getServerOrders());
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const list = getServerOrders();
    const orderNumber = `BL-${1049 + list.length}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerName: String(body.customerName || "Guest Parent"),
      customerEmail: String(body.customerEmail || ""),
      customerPhone: String(body.customerPhone || ""),
      shippingAddress: String(body.shippingAddress || ""),
      region: body.region === "outside" ? "outside" : "kerala",
      items: Array.isArray(body.items) ? body.items : [],
      subtotal: Number(body.subtotal) || 0,
      discountTotal: Number(body.discountTotal) || 0,
      shippingFee: Number(body.shippingFee) || 0,
      grandTotal: Number(body.grandTotal) || 0,
      paymentMethod: body.paymentMethod || "upi",
      status: "processing",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setServerOrders([newOrder, ...list]);
    return NextResponse.json(newOrder, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid order" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status } = (await req.json()) as { id: string; status: OrderStatus };
    const next = getServerOrders().map((o) =>
      o.id === id ? { ...o, status } : o
    );
    setServerOrders(next);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
