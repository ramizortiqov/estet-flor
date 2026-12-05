import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — ESTET FLORA",
  description: "Политика обработки персональных данных ESTET FLORA в соответствии с ФЗ-152.",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-serif text-3xl font-normal text-[#1A1A1A] mb-8">
            Политика конфиденциальности
          </h1>
          <div className="prose prose-sm max-w-none text-gray-600 space-y-6 leading-relaxed">
            <p>
              Настоящая Политика конфиденциальности регулирует порядок обработки персональных данных 
              пользователей сайта estetflora.ru в соответствии с Федеральным законом № 152-ФЗ 
              «О персональных данных».
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">1. Оператор данных</h2>
            <p>
              Оператором является ИП Иванова А.А. (ИНН 770000000000). 
              Данные российских граждан хранятся на серверах, расположенных на территории Российской Федерации.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">2. Цели обработки</h2>
            <p>
              Мы обрабатываем минимальный объём данных, необходимый для: обработки заказов и обращений, 
              улучшения работы сайта, аналитики посещаемости.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">3. Cookie-файлы</h2>
            <p>
              Сайт использует cookie-файлы для обеспечения корректной работы. Продолжая использование 
              сайта, вы соглашаетесь на использование cookie.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">4. Права пользователей</h2>
            <p>
              Вы вправе запросить информацию об обрабатываемых данных, их изменение или удаление. 
              Для этого напишите на наш Telegram: @estetflora.
            </p>
            <p className="text-xs text-gray-400">
              Дата последнего обновления: {new Date().toLocaleDateString("ru-RU")}
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
