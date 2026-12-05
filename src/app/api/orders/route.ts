import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, totalAmount, sessionId, source } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Items required" }, { status: 400 });
    }

    const [order] = await db
      .insert(orders)
      .values({
        sessionId: sessionId || null,
        items,
        totalAmount: totalAmount?.toString() || "0",
        status: "initiated",
        source: source || "telegram",
      })
      .returning();

    return NextResponse.json({ order, orderId: order.id });
  } catch (error) {
    console.error("Orders API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
