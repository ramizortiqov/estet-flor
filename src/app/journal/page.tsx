import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/db";
import { journalArticles } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const metadata: Metadata = {
  title: "Журнал о цветах — ESTET FLORA",
  description:
    "Полезные статьи о цветах: уход, тренды, идеи букетов, этикет и значение цветов. Журнал флористического бутика ESTET FLORA.",
};

export default async function JournalPage() {
  const articles = await db
    .select()
    .from(journalArticles)
    .where(eq(journalArticles.isPublished, true))
    .orderBy(desc(journalArticles.publishedAt));

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        {/* Header */}
        <div className="bg-[#F5F0E8] py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="section-subtitle mb-3">Истории о цветах</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1A1A1A] mb-4">Журнал</h1>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              Уход за цветами, тренды флористики, идеи для подарков и истории создания наших букетов
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {articles.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-6xl mb-4">📖</p>
              <h2 className="font-serif text-2xl text-[#1A1A1A] mb-2">Статьи скоро появятся</h2>
              <p className="text-gray-500 text-sm">Следите за нашим Telegram-каналом</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <Link key={article.id} href={`/journal/${article.slug}`} className="group">
                  <div className="bg-white">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {article.imageUrl ? (
                        <Image
                          src={article.imageUrl}
                          alt={article.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-[#F5F0E8] flex items-center justify-center text-5xl">🌸</div>
                      )}
                    </div>
                    <div className="p-6">
                      {article.publishedAt && (
                        <p className="text-xs text-gray-400 mb-2">
                          {new Date(article.publishedAt).toLocaleDateString("ru-RU", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      )}
                      <h2 className="font-serif text-xl font-normal text-[#1A1A1A] group-hover:text-[#7C2D3E] transition-colors mb-3">
                        {article.title}
                      </h2>
                      {article.excerpt && (
                        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{article.excerpt}</p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
