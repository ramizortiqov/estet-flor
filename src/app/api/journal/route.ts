import { NextResponse } from "next/server";
import { db } from "@/db";
import { journalArticles } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const rows = await db
      .select({
        id: journalArticles.id,
        title: journalArticles.title,
        slug: journalArticles.slug,
        excerpt: journalArticles.excerpt,
        imageUrl: journalArticles.imageUrl,
        publishedAt: journalArticles.publishedAt,
      })
      .from(journalArticles)
      .where(eq(journalArticles.isPublished, true))
      .orderBy(desc(journalArticles.publishedAt))
      .limit(3);

    return NextResponse.json({ articles: rows });
  } catch (error) {
    console.error("Journal API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
