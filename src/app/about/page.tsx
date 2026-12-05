import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Award, Users, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "О бутике ESTET FLORA — Премиальные цветы в Москве",
  description:
    "История цветочного бутика ESTET FLORA. Прямые поставки из Голландии и Эквадора. Профессиональные флористы, авторский дизайн, безупречный сервис.",
};

const values = [
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Свежесть",
    desc: "Прямые поставки из Голландии, Эквадора и Кении. Цветы приходят к вам на пике свежести, минуя посредников.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Качество",
    desc: "Каждый цветок проходит ручной отбор. Мы работаем только с проверенными поставщиками и сортами.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Сервис",
    desc: "Персональный подход к каждому заказу. Менеджер ответит в течение 5 минут и поможет выбрать идеальный букет.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Команда",
    desc: "Опытные флористы с многолетним стажем. Постоянное обучение, участие в профессиональных конкурсах.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        {/* Hero */}
        <div className="relative h-64 sm:h-80">
          <Image
            src="https://images.pexels.com/photos/17315438/pexels-photo-17315438.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1920"
            alt="ESTET FLORA бутик"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div>
              <p className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3">Наша история</p>
              <h1 className="font-serif text-4xl sm:text-5xl font-normal">О бутике</h1>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <p className="section-subtitle mb-4">Кто мы</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] mb-6">
                Цветы как искусство
              </h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  ESTET FLORA — это премиальный цветочный бутик в Москве, где каждый букет — авторская работа. 
                  Мы создаём цветочные истории для особых моментов вашей жизни.
                </p>
                <p>
                  Наша философия: цветы должны быть абсолютно свежими, а каждая композиция — нести 
                  характер и смысл. Мы работаем с лучшими сортами роз, пионов, орхидей и гортензий 
                  из Голландии, Эквадора и Кении.
                </p>
                <p>
                  Каждый заказ — это диалог с клиентом. Мы узнаём, для кого и по какому поводу, 
                  какое настроение вы хотите передать — и создаём букет, который скажет больше слов.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/4499921/pexels-photo-4499921.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=640"
                alt="Флористическая мастерская ESTET FLORA"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <p className="section-subtitle mb-3">Принципы</p>
              <h2 className="font-serif text-3xl font-normal text-[#1A1A1A]">Наши ценности</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-white p-8 text-center">
                  <div className="w-12 h-12 bg-[#F9EEF0] rounded-full flex items-center justify-center mx-auto mb-4 text-[#7C2D3E]">
                    {v.icon}
                  </div>
                  <h3 className="font-serif text-xl font-normal text-[#1A1A1A] mb-3">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-[#1A1A1A] text-white p-10 sm:p-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center mb-16">
            {[
              { num: "500+", label: "Довольных клиентов" },
              { num: "24/7", label: "Режим работы" },
              { num: "5 лет", label: "На рынке Москвы" },
              { num: "100%", label: "Гарантия свежести" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-serif text-3xl sm:text-4xl font-normal text-[#C9A84C] mb-2">{stat.num}</div>
                <div className="text-xs text-white/50 tracking-wider uppercase">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-serif text-3xl font-normal text-[#1A1A1A] mb-4">
              Готовы выбрать свой букет?
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Перейдите в каталог или напишите нам — поможем выбрать идеальную композицию
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/catalog" className="btn-primary">
                Перейти в каталог <ArrowRight size={16} />
              </Link>
              <a
                href="https://t.me/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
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
