import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Публичная оферта — ESTET FLORA",
  description: "Публичная оферта ESTET FLORA на оказание услуг доставки цветов.",
  robots: { index: false },
};

export default function OfferPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-serif text-3xl font-normal text-[#1A1A1A] mb-8">
            Публичная оферта
          </h1>
          <div className="prose prose-sm max-w-none text-gray-600 space-y-6 leading-relaxed">
            <p>
              Настоящий документ является публичной офертой ИП Иванова А.А. (далее — «Продавец») 
              на оказание услуг по продаже и доставке цветочных композиций.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">1. Предмет оферты</h2>
            <p>
              Продавец обязуется передать Покупателю товар (букеты, флористические композиции) 
              надлежащего качества, а Покупатель обязуется оплатить и принять товар.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">2. Порядок заказа</h2>
            <p>
              Заказы принимаются через Telegram @estetflora. Заказ считается принятым после 
              подтверждения менеджером. Оплата — 100% предоплата по реквизитам.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">3. Доставка</h2>
            <p>
              Доставка осуществляется по Москве и МО. Сроки и стоимость оговариваются 
              индивидуально при оформлении заказа.
            </p>
            <h2 className="font-serif text-xl text-[#1A1A1A]">4. Возврат и замена</h2>
            <p>
              В случае несоответствия качества товара (цветы не простояли 5 дней при правильном уходе) 
              Покупатель вправе потребовать замены или возврата средств. Претензии принимаются 
              в течение 3 дней с момента доставки при наличии фотоподтверждения.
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
