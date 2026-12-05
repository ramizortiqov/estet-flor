import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Truck, Clock, MapPin, Phone, Send, Check } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Доставка цветов по Москве и МО — ESTET FLORA",
  description:
    "Доставка свежих цветов по Москве и Московской области. За 2 часа, 24/7. Бесплатная доставка от 7000 ₽. Ночная и срочная доставка.",
};

const zones = [
  { name: "В пределах МКАД", time: "1–2 часа", price: "от 500 ₽", free: "от 7 000 ₽" },
  { name: "До 10 км за МКАД", time: "2–3 часа", price: "от 800 ₽", free: "от 10 000 ₽" },
  { name: "До 30 км за МКАД", time: "3–4 часа", price: "от 1 200 ₽", free: "от 15 000 ₽" },
  { name: "Более 30 км", time: "Уточняется", price: "Уточняется", free: "Уточняется" },
];

export default function DeliveryPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        {/* Hero */}
        <div className="bg-[#1A1A1A] text-white py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Быстро и надёжно
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal mb-6">
              Доставка цветов в Москве и МО
            </h1>
            <p className="text-white/60 text-base max-w-xl mx-auto">
              Доставляем авторские букеты и флористические композиции по всей Москве и Подмосковью. 
              Работаем круглосуточно, без выходных.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Key features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            <div className="bg-white p-8 text-center">
              <Clock className="w-8 h-8 text-[#7C2D3E] mx-auto mb-4" />
              <h3 className="font-serif text-xl mb-2">24/7</h3>
              <p className="text-sm text-gray-500">Доставляем в любое время суток, включая праздники</p>
            </div>
            <div className="bg-white p-8 text-center">
              <Truck className="w-8 h-8 text-[#7C2D3E] mx-auto mb-4" />
              <h3 className="font-serif text-xl mb-2">За 2 часа</h3>
              <p className="text-sm text-gray-500">Минимальное время доставки по Москве в пределах МКАД</p>
            </div>
            <div className="bg-white p-8 text-center">
              <MapPin className="w-8 h-8 text-[#7C2D3E] mx-auto mb-4" />
              <h3 className="font-serif text-xl mb-2">Вся Москва и МО</h3>
              <p className="text-sm text-gray-500">Доставляем в любой район Москвы и Подмосковья</p>
            </div>
          </div>

          {/* Zones table */}
          <div className="mb-16">
            <h2 className="font-serif text-3xl font-normal text-[#1A1A1A] mb-8">Зоны и стоимость доставки</h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white">
                <thead>
                  <tr className="border-b border-[#E8E2D9]">
                    <th className="text-left p-4 text-xs font-semibold tracking-wider uppercase text-gray-400">Зона</th>
                    <th className="text-left p-4 text-xs font-semibold tracking-wider uppercase text-gray-400">Время</th>
                    <th className="text-left p-4 text-xs font-semibold tracking-wider uppercase text-gray-400">Стоимость</th>
                    <th className="text-left p-4 text-xs font-semibold tracking-wider uppercase text-gray-400">Бесплатно от</th>
                  </tr>
                </thead>
                <tbody>
                  {zones.map((zone, i) => (
                    <tr key={i} className={i < zones.length - 1 ? "border-b border-[#E8E2D9]" : ""}>
                      <td className="p-4 text-sm font-medium text-[#1A1A1A]">{zone.name}</td>
                      <td className="p-4 text-sm text-gray-600">{zone.time}</td>
                      <td className="p-4 text-sm text-gray-600">{zone.price}</td>
                      <td className="p-4 text-sm text-[#7C2D3E] font-medium">{zone.free}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Additional info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#F5F0E8] p-8">
              <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-4">Срочная доставка</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Если вам нужны цветы срочно — напишите нам в Telegram. Мы постараемся 
                организовать доставку за 60–90 минут при наличии нужного букета на складе.
              </p>
              <ul className="space-y-2">
                {["Уведомление об отправке", "Фото букета перед отправкой", "Трек доставки"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check size={14} className="text-[#7C2D3E]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F5F0E8] p-8">
              <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-4">Условия заказа</h3>
              <ul className="space-y-3">
                {[
                  "Заказы принимаем через Telegram",
                  "Минимальная сумма заказа — 3 000 ₽",
                  "Предоплата 100% (реквизиты в Telegram)",
                  "Точное время — по согласованию",
                  "Получатель подтверждает доставку фото",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check size={14} className="text-[#7C2D3E] mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-[#7C2D3E] text-white p-8 sm:p-12 text-center">
            <h2 className="font-serif text-3xl font-normal mb-4">Готовы оформить доставку?</h2>
            <p className="text-white/70 text-sm mb-8">
              Напишите нам в Telegram — ответим в течение 5 минут и поможем выбрать идеальный букет
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://t.me/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#7C2D3E] font-semibold text-sm tracking-wider uppercase hover:bg-gray-100 transition-colors"
              >
                <Send size={18} />
                Написать в Telegram
              </a>
              <a
                href="tel:+74951234567"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/40 text-white font-medium text-sm tracking-wider uppercase hover:bg-white/10 transition-colors"
              >
                <Phone size={18} />
                +7 (495) 123-45-67
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
