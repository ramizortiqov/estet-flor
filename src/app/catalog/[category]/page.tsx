import { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const rows = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  if (!rows.length) {
    return { title: "Каталог — ESTET FLORA" };
  }

  const cat = rows[0];
  return {
    title: cat.seoTitle || `${cat.name} — ESTET FLORA`,
    description: cat.seoDescription || `Купить ${cat.name.toLowerCase()} с доставкой в Москве и МО. ESTET FLORA — премиальные цветы 24/7.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const rows = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  if (!rows.length) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2] pt-24 flex items-center justify-center"><div className="w-10 h-10 border-2 border-[#7C2D3E] border-t-transparent rounded-full animate-spin" /></div>}>
      <CatalogClient initialCategory={slug} />
    </Suspense>
  );
}
