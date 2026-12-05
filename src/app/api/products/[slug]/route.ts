import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, reviews, categories } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const productRows = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1);

    if (productRows.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const product = productRows[0];

    // Increment view count
    await db
      .update(products)
      .set({ viewCount: sql`${products.viewCount} + 1` })
      .where(eq(products.id, product.id));

    // Get approved reviews
    const productReviews = await db
      .select()
      .from(reviews)
      .where(and(eq(reviews.productId, product.id), eq(reviews.isApproved, true)));

    // Get related products
    const related = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        price: products.price,
        priceOld: products.priceOld,
        images: products.images,
        isNew: products.isNew,
        isBestseller: products.isBestseller,
        isAvailable: products.isAvailable,
      })
      .from(products)
      .where(and(eq(products.categoryId, product.categoryId!), eq(products.isAvailable, true)))
      .limit(4);

    // Get category
    let category = null;
    if (product.categoryId) {
      const catRows = await db
        .select()
        .from(categories)
        .where(eq(categories.id, product.categoryId))
        .limit(1);
      category = catRows[0] || null;
    }

    return NextResponse.json({
      product,
      reviews: productReviews,
      related: related.filter((r) => r.slug !== slug),
      category,
    });
  } catch (error) {
    console.error("Product detail API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
