import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Phone, Clock, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Контакты — ESTET FLORA",
  description: "Контакты цветочного бутика ESTET FLORA. Телефон, Telegram, адрес, режим работы. Доставка цветов по Москве и МО 24/7.",
};

export default function ContactsPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Мы рядом</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1A1A1A]">Контакты</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white p-8">
              <h2 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-6">Как связаться</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F9EEF0] rounded-full flex items-center justify-center flex-shrink-0">
                    <Send size={18} className="text-[#229ED9]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Telegram (предпочтительно)</p>
                    <a href="https://t.me/estetflora" className="text-[#229ED9] font-medium hover:underline">@estetflora</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F9EEF0] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-[#7C2D3E]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Телефон</p>
                    <a href="tel:+74951234567" className="text-[#1A1A1A] font-medium hover:text-[#7C2D3E]">+7 (495) 123-45-67</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F9EEF0] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-[#7C2D3E]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Режим работы</p>
                    <p className="text-[#1A1A1A] font-medium">Ежедневно, 24/7</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F9EEF0] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-[#7C2D3E]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Зона работы</p>
                    <p className="text-[#1A1A1A] font-medium">Москва и Московская область</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A1A] text-white p-8">
              <h2 className="font-serif text-2xl font-normal mb-6">Написать флористу</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Быстрее всего мы отвечаем в Telegram. Опишите ваш запрос — поможем выбрать 
                идеальный букет для любого случая.
              </p>
              <a
                href="https://t.me/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#229ED9] text-white text-sm font-medium tracking-wider uppercase hover:bg-[#1a8fbe] transition-colors w-full justify-center mb-4"
              >
                <Send size={18} />
                Открыть Telegram
              </a>
              <p className="text-xs text-white/30 text-center">Среднее время ответа — 5 минут</p>
            </div>
          </div>

          {/* Reqs */}
          <div className="bg-[#F5F0E8] p-6">
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A] mb-4">Реквизиты</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>ИП Иванова Анна Александровна</p>
              <p>ИНН: 770000000000</p>
              <p>ОГРНИП: 321770000000000</p>
              <p>Юридический адрес: г. Москва</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
