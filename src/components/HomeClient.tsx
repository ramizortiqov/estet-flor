"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Send, Star, Check, Clock, Truck, Shield, Flower2 } from "lucide-react";
import ProductCard from "./ProductCard";
import Header from "./Header";
import Footer from "./Footer";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  priceOld: string | null;
  images: string[] | null;
  isNew: boolean | null;
  isBestseller: boolean | null;
  isAvailable: boolean | null;
  isBouquetOfDay: boolean | null;
  bouquetOfDayPrice: string | null;
  size: string | null;
}

interface Review {
  id: number;
  authorName: string;
  rating: number;
  text: string;
}

interface GalleryItem {
  id: number;
  imageUrl: string;
  caption: string | null;
}

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  imageUrl: string | null;
  publishedAt: string | null;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  imageUrl: string | null;
}

const occasions = [
  { slug: "birthday", label: "День рождения", emoji: "🎂" },
  { slug: "romance", label: "Романтика", emoji: "💕" },
  { slug: "wedding", label: "Свадьба", emoji: "💍" },
  { slug: "corporate", label: "Корпоратив", emoji: "🏢" },
  { slug: "anniversary", label: "Юбилей", emoji: "🥂" },
  { slug: "thanks", label: "Благодарность", emoji: "🙏" },
];

const features = [
  {
    icon: <Flower2 className="w-6 h-6" />,
    title: "Прямые поставки",
    desc: "Цветы из Голландии, Эквадора и Кении. Без посредников — только свежесть.",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Доставка 24/7",
    desc: "Курьер приедет в удобное время. По Москве за 2 часа, ночная доставка.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Гарантия свежести",
    desc: "Если цветы не простоят 5 дней — заменим или вернём деньги.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Срочный заказ",
    desc: "Готовы к доставке за 90 минут. Напишите нам — решим любую задачу.",
  },
];

export default function HomeClient() {
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [newItems, setNewItems] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [bouquetOfDay, setBouquetOfDay] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/products?sort=popular&limit=4").then((r) => r.json()),
      fetch("/api/products?sort=new&limit=4").then((r) => r.json()),
      fetch("/api/reviews").then((r) => r.json()),
      fetch("/api/gallery").then((r) => r.json()),
      fetch("/api/journal").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ])
      .then(([bestsellersData, newData, reviewsData, galleryData, journalData, catsData]) => {
        setBestsellers(bestsellersData.products || []);
        setNewItems(newData.products || []);
        setReviews(reviewsData.reviews || []);
        setGallery(galleryData.items || []);
        setArticles(journalData.articles || []);
        setCategories(catsData.categories || []);

        const bod = (bestsellersData.products || []).find((p: Product) => p.isBouquetOfDay);
        if (bod) setBouquetOfDay(bod);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/33791888/pexels-photo-33791888.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1400&w=1920"
          alt="ESTET FLORA — премиальные букеты"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-white/70 mb-6">
            Москва и МО · Доставка 24/7
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-tight mb-6">
            Цветы, которые
            <br />
            <em className="italic">говорят</em> вместо слов
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Авторские букеты и флористические композиции премиум-класса. Свежесть, эксклюзивность, безупречный сервис.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/catalog" className="btn-primary px-8 py-4 text-sm">
              Выбрать букет
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://t.me/estetflora"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white px-8 py-4 text-sm"
            >
              <Send size={16} />
              Написать в Telegram
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <div className="w-px h-12 bg-white/20 animate-pulse" />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-subtitle mb-3">Ассортимент</p>
          <h2 className="section-title">Коллекции</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {(categories.length > 0
            ? categories
            : [
                { id: 1, name: "Букеты", slug: "bouquets", imageUrl: null },
                { id: 2, name: "Моно-букеты", slug: "mono", imageUrl: null },
                { id: 3, name: "Композиции", slug: "compositions", imageUrl: null },
                { id: 4, name: "В коробках", slug: "boxes", imageUrl: null },
                { id: 5, name: "Подписка", slug: "subscription", imageUrl: null },
              ]
          ).map((cat) => (
            <Link
              key={cat.id}
              href={`/catalog/${cat.slug}`}
              className="group relative aspect-square overflow-hidden bg-[#F5F0E8] flex flex-col items-center justify-center hover:shadow-lg transition-shadow"
            >
              {cat.imageUrl && (
                <Image
                  src={cat.imageUrl}
                  alt={cat.name}
                  fill
                  className="object-cover opacity-70 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="relative z-10 text-white font-medium text-sm text-center px-3 font-serif">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* BOUQUET OF DAY */}
      {bouquetOfDay && (
        <section className="py-16 bg-[#1A1A1A] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden">
                <Image
                  src={bouquetOfDay.images?.[0] || ""}
                  alt={bouquetOfDay.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-[#C9A84C] px-3 py-1.5">
                  <span className="text-white text-xs font-bold tracking-wider uppercase">✦ Букет дня</span>
                </div>
              </div>
              <div>
                <p className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                  Специальная цена
                </p>
                <h2 className="font-serif text-4xl lg:text-5xl font-normal mb-6">{bouquetOfDay.name}</h2>
                <div className="flex items-baseline gap-4 mb-8">
                  <span className="text-3xl font-semibold">
                    {Number(bouquetOfDay.bouquetOfDayPrice || bouquetOfDay.price).toLocaleString("ru-RU")} ₽
                  </span>
                  {bouquetOfDay.priceOld && (
                    <span className="text-xl text-white/40 line-through">
                      {Number(bouquetOfDay.price).toLocaleString("ru-RU")} ₽
                    </span>
                  )}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-md">
                  Каждый день мы выбираем один букет и предлагаем его по особой цене. Успейте заказать — предложение ограничено.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href={`/product/${bouquetOfDay.slug}`} className="btn-primary">
                    Подробнее
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href={`https://t.me/estetflora?text=${encodeURIComponent(
                      `Здравствуйте! Хочу заказать Букет дня: ${bouquetOfDay.name}. Ссылка: /product/${bouquetOfDay.slug}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-white"
                  >
                    <Send size={16} />
                    Заказать в Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BESTSELLERS */}
      <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-subtitle mb-3">Популярное</p>
            <h2 className="section-title">Хиты продаж</h2>
          </div>
          <Link
            href="/catalog"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#7C2D3E] hover:gap-3 transition-all"
          >
            Весь каталог <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[4/5] shimmer" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="text-center mt-10 sm:hidden">
          <Link href="/catalog" className="btn-outline">
            Весь каталог <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* OCCASIONS */}
      <section className="py-16 sm:py-24 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Для каждого момента</p>
            <h2 className="section-title">Выберите повод</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {occasions.map((occ) => (
              <Link
                key={occ.slug}
                href={`/occasions/${occ.slug}`}
                className="flex flex-col items-center gap-3 p-5 bg-white hover:bg-[#7C2D3E] hover:text-white transition-all duration-300 group"
              >
                <span className="text-2xl">{occ.emoji}</span>
                <span className="text-xs font-medium text-center tracking-wide">{occ.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      {newItems.length > 0 && (
        <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-subtitle mb-3">Только что</p>
              <h2 className="section-title">Новинки</h2>
            </div>
            <Link
              href="/catalog?sort=new"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#7C2D3E] hover:gap-3 transition-all"
            >
              Смотреть все <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* WHY US */}
      <section className="py-16 sm:py-24 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3">Наши стандарты</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-normal">Почему ESTET FLORA</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-5 text-[#C9A84C]">
                  {f.icon}
                </div>
                <h3 className="font-serif text-xl mb-3">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Наши работы</p>
            <h2 className="section-title">Из мастерской</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {gallery.map((item) => (
              <div key={item.id} className="relative aspect-square overflow-hidden group">
                <Image
                  src={item.imageUrl}
                  alt={item.caption || "Из мастерской ESTET FLORA"}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16.67vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* REVIEWS */}
      {reviews.length > 0 && (
        <section className="py-16 sm:py-24 bg-[#F5F0E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="section-subtitle mb-3">Доверие</p>
              <h2 className="section-title">Отзывы клиентов</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="#C9A84C" className="text-[#C9A84C]" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-4">{review.text}</p>
                  <p className="text-xs font-semibold text-[#1A1A1A] tracking-wide">{review.authorName}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* JOURNAL */}
      {articles.length > 0 && (
        <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-subtitle mb-3">Истории</p>
              <h2 className="section-title">Журнал</h2>
            </div>
            <Link
              href="/journal"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#7C2D3E] hover:gap-3 transition-all"
            >
              Все статьи <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link key={article.id} href={`/journal/${article.slug}`} className="group">
                <div className="relative aspect-[4/3] overflow-hidden mb-4">
                  {article.imageUrl && (
                    <Image
                      src={article.imageUrl}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  )}
                </div>
                <h3 className="font-serif text-lg font-normal text-[#1A1A1A] group-hover:text-[#7C2D3E] transition-colors mb-2">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="text-sm text-gray-500 line-clamp-2">{article.excerpt}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* TELEGRAM CTA */}
      <section className="py-16 sm:py-24 bg-[#7C2D3E] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/60 mb-4">Эксклюзивные предложения</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-normal mb-6">
            Подпишитесь на наш Telegram-канал
          </h2>
          <p className="text-white/70 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Первыми узнавайте о новинках, акциях и «букете дня». Подписчики получают скидку 10% на первый заказ.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://t.me/estetflora"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#7C2D3E] font-semibold text-sm tracking-wider uppercase hover:bg-gray-100 transition-colors"
            >
              <Send size={18} />
              Подписаться на канал
            </a>
          </div>
          <ul className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            {["Новинки первыми", "Спецпредложения", "Советы флориста"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                <Check size={14} className="text-white/50" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DELIVERY BANNER */}
      <section className="py-12 bg-[#FAF7F2] border-t border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <p className="font-serif text-2xl font-normal text-[#1A1A1A] mb-1">2 часа</p>
              <p className="text-sm text-gray-500">Доставка по Москве</p>
            </div>
            <div className="sm:border-x border-[#E8E2D9] px-6">
              <p className="font-serif text-2xl font-normal text-[#1A1A1A] mb-1">24/7</p>
              <p className="text-sm text-gray-500">Работаем без выходных</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-normal text-[#1A1A1A] mb-1">500+</p>
              <p className="text-sm text-gray-500">Довольных клиентов</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Mobile sticky Telegram button */}
      <a
        href="https://t.me/estetflora"
        target="_blank"
        rel="noopener noreferrer"
        className="tg-sticky"
      >
        <Send size={16} />
        Написать в Telegram
      </a>
    </>
  );
}
