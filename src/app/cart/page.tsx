"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, Send, ArrowLeft, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, clearCart, buildTelegramMessage } = useCart();
  const [ordering, setOrdering] = useState(false);

  const handleTelegramOrder = async () => {
    setOrdering(true);
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          totalAmount: total,
          source: "telegram",
        }),
      });
    } catch (e) {
      console.error(e);
    }

    const message = buildTelegramMessage();
    const encoded = encodeURIComponent(message);
    window.open(`https://t.me/estetflora?text=${encoded}`, "_blank");
    setOrdering(false);
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back link */}
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#7C2D3E] mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Продолжить покупки
          </Link>

          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] mb-8">
            Корзина
          </h1>

          {items.length === 0 ? (
            <div className="text-center py-24">
              <ShoppingBag size={64} className="text-gray-200 mx-auto mb-6" />
              <h2 className="font-serif text-2xl text-[#1A1A1A] mb-3">Корзина пуста</h2>
              <p className="text-gray-500 text-sm mb-8">
                Добавьте цветы из каталога, чтобы оформить заказ
              </p>
              <Link href="/catalog" className="btn-primary">
                Перейти в каталог
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-white flex gap-4 p-4">
                    <div className="relative w-20 h-24 sm:w-24 sm:h-28 flex-shrink-0 overflow-hidden bg-[#F5F0E8]">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/product/${item.slug}`}
                            className="text-sm font-medium text-[#1A1A1A] hover:text-[#7C2D3E] transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          {item.size && (
                            <span className="text-xs text-gray-400 mt-1 block">Размер: {item.size}</span>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex-shrink-0 p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-7 h-7 border border-[#E8E2D9] flex items-center justify-center text-gray-600 hover:border-[#7C2D3E] transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 border border-[#E8E2D9] flex items-center justify-center text-gray-600 hover:border-[#7C2D3E] transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-base font-semibold text-[#1A1A1A]">
                          {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={clearCart}
                  className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                >
                  Очистить корзину
                </button>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white p-6 sticky top-24">
                  <h2 className="font-serif text-xl font-normal mb-5">Итого</h2>

                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Товары ({items.reduce((s, i) => s + i.quantity, 0)} шт.)</span>
                      <span>{total.toLocaleString("ru-RU")} ₽</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Доставка</span>
                      <span>Уточняется</span>
                    </div>
                    <div className="border-t border-[#E8E2D9] pt-3 flex justify-between text-base font-semibold text-[#1A1A1A]">
                      <span>К оплате</span>
                      <span>{total.toLocaleString("ru-RU")} ₽</span>
                    </div>
                  </div>

                  <button
                    onClick={handleTelegramOrder}
                    disabled={ordering}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-[#229ED9] text-white text-sm font-medium tracking-wider uppercase hover:bg-[#1a8fbe] transition-colors disabled:opacity-60"
                  >
                    <Send size={18} />
                    {ordering ? "Перенаправление..." : "Оформить в Telegram"}
                  </button>

                  <p className="text-xs text-gray-400 text-center mt-4 leading-relaxed">
                    Нажимая кнопку, вы будете перенаправлены в Telegram для подтверждения заказа.
                    Оплата — при получении.
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#E8E2D9]">
                    <p className="text-xs text-gray-400 text-center">
                      Остались вопросы? Напишите нам:{" "}
                      <a href="https://t.me/estetflora" className="text-[#229ED9] hover:underline">
                        @estetflora
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
