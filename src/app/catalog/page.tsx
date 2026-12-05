import { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Каталог премиальных цветов и букетов — ESTET FLORA",
  description:
    "Полный каталог авторских букетов, флористических композиций и цветов в коробках. Доставка по Москве и МО 24/7. Фильтрация по цене, цвету и поводу.",
};

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2] pt-24 flex items-center justify-center"><div className="w-10 h-10 border-2 border-[#7C2D3E] border-t-transparent rounded-full animate-spin" /></div>}>
      <CatalogClient />
    </Suspense>
  );
}
