import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/db";
import { journalArticles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rows = await db
    .select()
    .from(journalArticles)
    .where(eq(journalArticles.slug, slug))
    .limit(1);

  if (!rows.length) return { title: "Статья не найдена — ESTET FLORA" };

  const article = rows[0];
  return {
    title: article.seoTitle || `${article.title} — ESTET FLORA`,
    description: article.seoDescription || article.excerpt || "",
    openGraph: {
      images: article.imageUrl ? [{ url: article.imageUrl }] : [],
    },
  };
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const rows = await db
    .select()
    .from(journalArticles)
    .where(eq(journalArticles.slug, slug))
    .limit(1);

  if (!rows.length || !rows[0].isPublished) notFound();

  const article = rows[0];

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        {/* Hero image */}
        {article.imageUrl && (
          <div className="relative h-64 sm:h-96">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        )}

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#7C2D3E] mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Вернуться в журнал
          </Link>

          {article.publishedAt && (
            <p className="text-xs text-[#7C2D3E] font-semibold tracking-wider uppercase mb-3">
              {new Date(article.publishedAt).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] mb-6 leading-tight">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="text-lg text-gray-600 leading-relaxed mb-8 border-l-2 border-[#7C2D3E] pl-6">
              {article.excerpt}
            </p>
          )}

          {article.content && (
            <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
              <p>{article.content}</p>
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-[#E8E2D9]">
            <p className="text-sm text-gray-400 mb-4">Понравилась статья?</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/catalog" className="btn-primary text-xs px-6 py-3">
                Перейти в каталог
              </Link>
              <a
                href="https://t.me/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs px-6 py-3"
              >
                Написать флористу
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
