import { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";
import { Suspense } from "react";

interface Props {
  params: Promise<{ slug: string }>;
}

const occasionMeta: Record<string, { title: string; description: string }> = {
  birthday: {
    title: "Букеты на день рождения с доставкой в Москве — ESTET FLORA",
    description: "Авторские букеты на день рождения. Доставка по Москве и МО 24/7. Свежие цветы, роскошная упаковка.",
  },
  romance: {
    title: "Романтические букеты с доставкой — ESTET FLORA",
    description: "Романтические букеты для признания в любви. Розы, пионы, орхидеи. Доставка по Москве 24/7.",
  },
  wedding: {
    title: "Свадебная флористика в Москве — ESTET FLORA",
    description: "Свадебные букеты и флористическое оформление. ESTET FLORA — ваш флорист для особого дня.",
  },
  corporate: {
    title: "Корпоративные букеты в Москве — ESTET FLORA",
    description: "Корпоративные цветы и флористика для бизнеса. Оформление мероприятий, регулярные поставки.",
  },
  anniversary: {
    title: "Букеты на юбилей с доставкой — ESTET FLORA",
    description: "Роскошные букеты на юбилей. Премиальные цветы с доставкой по Москве и МО 24/7.",
  },
  thanks: {
    title: "Букеты в знак благодарности — ESTET FLORA",
    description: "Красивые букеты для выражения благодарности. Доставка по Москве 24/7. ESTET FLORA.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = occasionMeta[slug];
  return {
    title: meta?.title || "Букеты по поводу — ESTET FLORA",
    description: meta?.description || "Авторские букеты с доставкой по Москве и МО. ESTET FLORA.",
  };
}

export default function OccasionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2] pt-24 flex items-center justify-center"><div className="w-10 h-10 border-2 border-[#7C2D3E] border-t-transparent rounded-full animate-spin" /></div>}>
      <CatalogClient />
    </Suspense>
  );
}
