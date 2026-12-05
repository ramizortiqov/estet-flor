import { Metadata } from "next";
import ProductDetailClient from "@/components/ProductDetailClient";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (!rows.length) return { title: "Товар не найден — ESTET FLORA" };

  const product = rows[0];
  return {
    title: `${product.name} — купить с доставкой в Москве | ESTET FLORA`,
    description: product.description?.substring(0, 160) ||
      `Купить "${product.name}" с доставкой по Москве и МО. Свежие цветы, авторский дизайн. ESTET FLORA — премиальный цветочный бутик.`,
    openGraph: {
      images: product.images?.[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (!rows.length) notFound();

  return <ProductDetailClient slug={slug} />;
}
