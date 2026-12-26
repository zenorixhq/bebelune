import { NextResponse } from "next/server";
import { getServerProducts, setServerProducts } from "@/lib/serverStore";
import { slugify } from "@/lib/utils";
import { Product } from "@/types/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const list = getServerProducts();
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const list = getServerProducts();
    const id = `prod-${Date.now()}`;
    const newProduct: Product = {
      id,
      slug: body.slug || slugify(body.title) || id,
      title: String(body.title || "Untitled Piece"),
      shortDescription: String(body.shortDescription || ""),
      description: String(body.description || ""),
      price: Number(body.price) || 0,
      salePrice: body.salePrice ? Number(body.salePrice) : undefined,
      category: String(body.category || "newborn"),
      ageLabel: String(body.ageLabel || "0–12M"),
      tags: Array.isArray(body.tags) ? body.tags : [body.category || "newborn"],
      images:
        Array.isArray(body.images) && body.images.length > 0
          ? body.images
          : ["/logo.jpg"],
      sizes:
        Array.isArray(body.sizes) && body.sizes.length > 0
          ? body.sizes
          : ["0–3M", "3–6M"],
      fabric: String(body.fabric || "100% Organic Cotton"),
      care: String(body.care || "Gentle cold wash. Dry flat."),
      rating: Number(body.rating) || 4.8,
      reviewCount: Number(body.reviewCount) || 0,
      inStock: body.inStock !== false,
      stockCount: Number(body.stockCount ?? 10),
      featured: Boolean(body.featured),
      isNewArrival: Boolean(body.isNewArrival),
      isBestSeller: Boolean(body.isBestSeller),
    };
    setServerProducts([newProduct, ...list]);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid product payload" }, { status: 400 });
  }
}
