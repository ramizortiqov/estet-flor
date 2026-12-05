"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Send, ShoppingBag, Star, ChevronLeft, ChevronRight, Check, Leaf, Clock } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import ProductCard from "./ProductCard";
import { useCart } from "@/context/CartContext";

interface Product {
  id: number;
  name: string;
  slug: string;
  categoryId: number | null;
  price: string;
  priceOld: string | null;
  description: string | null;
  composition: string | null;
  height: number | null;
  diameter: number | null;
  size: string | null;
  occasion: string[] | null;
  colors: string[] | null;
  flowerTypes: string[] | null;
  images: string[] | null;
  isAvailable: boolean | null;
  isNew: boolean | null;
  isBestseller: boolean | null;
  isBouquetOfDay: boolean | null;
  bouquetOfDayPrice: string | null;
  careInstructions: string | null;
  viewCount: number | null;
}

interface Review {
  id: number;
  authorName: string;
  rating: number;
  text: string;
  createdAt: string;
}

interface RelatedProduct {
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

interface Category {
  id: number;
  name: string;
  slug: string;
}

export default function ProductDetailClient({ slug }: { slug: string }) {
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<RelatedProduct[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data.product);
        setReviews(data.reviews || []);
        setRelated(data.related || []);
        setCategory(data.category || null);
        if (data.product?.size) setSelectedSize(data.product.size);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-[#7C2D3E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400 text-sm">Загрузка...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <div className="text-center">
            <p className="text-6xl mb-4">🌸</p>
            <h1 className="font-serif text-3xl mb-4">Букет не найден</h1>
            <Link href="/catalog" className="btn-primary">Вернуться в каталог</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const price = Number(product.price);
  const displayPrice = product.isBouquetOfDay && product.bouquetOfDayPrice
    ? Number(product.bouquetOfDayPrice)
    : price;
  const images = product.images || [];
  const avgRating = reviews.length
    ? Math.round(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length)
    : 0;

  const telegramMessage = encodeURIComponent(
    `Здравствуйте! Хочу заказать: ${product.name}, размер: ${selectedSize}, цена: ${displayPrice.toLocaleString("ru-RU")} ₽. Ссылка: /product/${product.slug}`
  );

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: displayPrice,
      image: images[0] || "",
      quantity: 1,
      size: selectedSize,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#7C2D3E]">Главная</Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-[#7C2D3E]">Каталог</Link>
            {category && (
              <>
                <span>/</span>
                <Link href={`/catalog/${category.slug}`} className="hover:text-[#7C2D3E]">{category.name}</Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#1A1A1A] line-clamp-1">{product.name}</span>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
            {/* Gallery */}
            <div>
              {/* Main image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#F5F0E8] mb-4">
                {images.length > 0 ? (
                  <Image
                    src={images[activeImage]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-8xl">🌸</div>
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isBouquetOfDay && (
                    <span className="px-3 py-1.5 bg-[#C9A84C] text-white text-xs font-semibold tracking-wider uppercase">
                      Букет дня
                    </span>
                  )}
                  {product.isNew && (
                    <span className="px-3 py-1.5 bg-[#7C2D3E] text-white text-xs font-semibold tracking-wider uppercase">
                      Новинка
                    </span>
                  )}
                </div>

                {/* Navigation arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-sm transition-colors"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-sm transition-colors"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 overflow-hidden transition-all ${
                        activeImage === i ? "ring-2 ring-[#7C2D3E]" : "opacity-60 hover:opacity-80"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} — фото ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product info */}
            <div>
              {/* Title and rating */}
              <div className="mb-6">
                <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] mb-3">
                  {product.name}
                </h1>
                {reviews.length > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < avgRating ? "#C9A84C" : "none"}
                          className={i < avgRating ? "text-[#C9A84C]" : "text-gray-300"}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{reviews.length} отзыв{reviews.length > 1 ? "а" : ""}</span>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-[#E8E2D9]">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-semibold text-[#1A1A1A]">
                    {displayPrice.toLocaleString("ru-RU")} ₽
                  </span>
                  {product.isBouquetOfDay && product.priceOld && (
                    <span className="text-xl text-gray-400 line-through">
                      {price.toLocaleString("ru-RU")} ₽
                    </span>
                  )}
                  {product.isBouquetOfDay && (
                    <span className="text-sm font-medium text-[#C9A84C]">Цена дня</span>
                  )}
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2 mt-3">
                  <div className={`w-2 h-2 rounded-full ${product.isAvailable ? "bg-green-500" : "bg-gray-300"}`} />
                  <span className="text-sm text-gray-600">
                    {product.isAvailable ? "В наличии" : "Под заказ"}
                  </span>
                </div>
              </div>

              {/* Size selection */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-400 mb-3">Размер</h3>
                <div className="flex gap-2">
                  {["S", "M", "L", "XL"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 text-sm font-medium border transition-all ${
                        selectedSize === s
                          ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                          : "bg-white text-gray-700 border-[#E8E2D9] hover:border-[#1A1A1A]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specs */}
              {(product.height || product.diameter || product.composition) && (
                <div className="mb-6 pb-6 border-b border-[#E8E2D9]">
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-400 mb-3">Характеристики</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {product.height && (
                      <div>
                        <span className="text-xs text-gray-400 block">Высота</span>
                        <span className="text-sm font-medium text-[#1A1A1A]">{product.height} см</span>
                      </div>
                    )}
                    {product.diameter && (
                      <div>
                        <span className="text-xs text-gray-400 block">Диаметр</span>
                        <span className="text-sm font-medium text-[#1A1A1A]">{product.diameter} см</span>
                      </div>
                    )}
                  </div>
                  {product.composition && (
                    <div className="mt-3">
                      <span className="text-xs text-gray-400 block mb-1">Состав</span>
                      <span className="text-sm text-[#1A1A1A]">{product.composition}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex flex-col gap-3 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.isAvailable}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-[#1A1A1A] text-white text-sm font-medium tracking-wider uppercase hover:bg-[#2D2D2D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addedToCart ? (
                    <>
                      <Check size={18} />
                      Добавлено в корзину
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      Добавить в корзину
                    </>
                  )}
                </button>
                <a
                  href={`https://t.me/estetflora?text=${telegramMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-4 bg-[#229ED9] text-white text-sm font-medium tracking-wider uppercase hover:bg-[#1a8fbe] transition-colors"
                >
                  <Send size={18} />
                  Заказать в Telegram
                </a>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-2 p-3 bg-[#F5F0E8]">
                  <Leaf size={16} className="text-[#7C2D3E] flex-shrink-0" />
                  <span className="text-xs text-gray-600">Гарантия свежести 5 дней</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-[#F5F0E8]">
                  <Clock size={16} className="text-[#7C2D3E] flex-shrink-0" />
                  <span className="text-xs text-gray-600">Доставка за 2 часа</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <h2 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-4">О букете</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
              </div>
              {product.careInstructions && (
                <div className="bg-[#F5F0E8] p-6">
                  <h3 className="font-serif text-xl font-normal text-[#1A1A1A] mb-4">Уход за букетом</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{product.careInstructions}</p>
                </div>
              )}
            </div>
          )}

          {/* Reviews */}
          {reviews.length > 0 && (
            <div className="mt-16">
              <h2 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-8">
                Отзывы ({reviews.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-white p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="#C9A84C" className="text-[#C9A84C]" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{review.text}</p>
                    <p className="text-xs font-semibold text-[#1A1A1A]">{review.authorName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-8">Похожие букеты</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />

      <a
        href={`https://t.me/estetflora?text=${telegramMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="tg-sticky"
      >
        <Send size={16} />
        Заказать
      </a>
    </>
  );
}
