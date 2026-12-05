import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(reviews)
      .where(eq(reviews.isApproved, true))
      .orderBy(desc(reviews.createdAt))
      .limit(10);

    return NextResponse.json({ reviews: rows });
  } catch (error) {
    console.error("Reviews API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
