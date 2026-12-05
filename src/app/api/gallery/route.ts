import { NextResponse } from "next/server";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(galleryItems)
      .where(eq(galleryItems.isVisible, true))
      .orderBy(asc(galleryItems.sortOrder));

    return NextResponse.json({ items: rows });
  } catch (error) {
    console.error("Gallery API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
