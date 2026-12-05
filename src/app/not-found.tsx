import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center pt-20">
        <div className="text-center px-4">
          <p className="text-8xl mb-6">🌸</p>
          <h1 className="font-serif text-5xl font-normal text-[#1A1A1A] mb-4">404</h1>
          <p className="text-xl text-gray-500 mb-2">Страница не найдена</p>
          <p className="text-sm text-gray-400 mb-10 max-w-sm mx-auto">
            Возможно, букет уже забрали, или страница была перемещена
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/" className="btn-primary">
              На главную <ArrowRight size={16} />
            </Link>
            <Link href="/catalog" className="btn-outline">
              В каталог
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
