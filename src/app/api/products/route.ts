import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq, like, and, gte, lte, desc, asc, or, sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get("category");
    const search = searchParams.get("search");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "popular";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const offset = (page - 1) * limit;

    const conditions = [];

    if (categorySlug) {
      const category = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, categorySlug))
        .limit(1);
      if (category.length > 0) {
        conditions.push(eq(products.categoryId, category[0].id));
      }
    }

    if (search) {
      conditions.push(
        or(
          like(products.name, `%${search}%`),
          like(products.description, `%${search}%`),
          like(products.composition, `%${search}%`)
        )
      );
    }

    if (minPrice) {
      conditions.push(gte(products.price, minPrice));
    }

    if (maxPrice) {
      conditions.push(lte(products.price, maxPrice));
    }

    conditions.push(eq(products.isAvailable, true));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    let orderClause;
    switch (sort) {
      case "price_asc":
        orderClause = asc(products.price);
        break;
      case "price_desc":
        orderClause = desc(products.price);
        break;
      case "new":
        orderClause = desc(products.createdAt);
        break;
      default:
        orderClause = desc(products.viewCount);
    }

    const [rows, countRows] = await Promise.all([
      db
        .select({
          id: products.id,
          name: products.name,
          slug: products.slug,
          categoryId: products.categoryId,
          price: products.price,
          priceOld: products.priceOld,
          description: products.description,
          composition: products.composition,
          height: products.height,
          diameter: products.diameter,
          size: products.size,
          occasion: products.occasion,
          colors: products.colors,
          flowerTypes: products.flowerTypes,
          images: products.images,
          isAvailable: products.isAvailable,
          isNew: products.isNew,
          isBestseller: products.isBestseller,
          isBouquetOfDay: products.isBouquetOfDay,
          bouquetOfDayPrice: products.bouquetOfDayPrice,
          bouquetOfDayExpiry: products.bouquetOfDayExpiry,
          careInstructions: products.careInstructions,
          viewCount: products.viewCount,
        })
        .from(products)
        .where(whereClause)
        .orderBy(orderClause)
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)` })
        .from(products)
        .where(whereClause),
    ]);

    return NextResponse.json({
      products: rows,
      total: Number(countRows[0]?.count || 0),
      page,
      limit,
      totalPages: Math.ceil(Number(countRows[0]?.count || 0) / limit),
    });
  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
