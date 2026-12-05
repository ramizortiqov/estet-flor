"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Send } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: string | number;
  priceOld?: string | number | null;
  images?: string[] | null;
  isNew?: boolean | null;
  isBestseller?: boolean | null;
  isAvailable?: boolean | null;
  isBouquetOfDay?: boolean | null;
  bouquetOfDayPrice?: string | number | null;
  size?: string | null;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const price = Number(product.price);
  const priceOld = product.priceOld ? Number(product.priceOld) : null;
  const image = product.images?.[0] || "https://images.pexels.com/photos/33791888/pexels-photo-33791888.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
  const displayPrice = product.isBouquetOfDay && product.bouquetOfDayPrice
    ? Number(product.bouquetOfDayPrice)
    : price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: displayPrice,
      image,
      quantity: 1,
      size: product.size || "M",
    });
  };

  const telegramMessage = encodeURIComponent(
    `Здравствуйте! Хочу заказать: ${product.name}, цена: ${displayPrice.toLocaleString("ru-RU")} ₽. Ссылка: /product/${product.slug}`
  );

  return (
    <div className="group relative bg-white card-hover">
      {/* Image */}
      <Link href={`/product/${product.slug}`} className="block relative overflow-hidden aspect-[4/5]">
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isBouquetOfDay && (
            <span className="px-2 py-1 bg-[#C9A84C] text-white text-[10px] font-semibold tracking-wider uppercase">
              Букет дня
            </span>
          )}
          {product.isNew && !product.isBouquetOfDay && (
            <span className="px-2 py-1 bg-[#7C2D3E] text-white text-[10px] font-semibold tracking-wider uppercase">
              Новинка
            </span>
          )}
          {product.isBestseller && !product.isNew && !product.isBouquetOfDay && (
            <span className="px-2 py-1 bg-[#1A1A1A] text-white text-[10px] font-semibold tracking-wider uppercase">
              Хит
            </span>
          )}
        </div>

        {!product.isAvailable && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-sm font-medium text-gray-500 tracking-wide uppercase">Нет в наличии</span>
          </div>
        )}

        {/* Quick action overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={!product.isAvailable}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white text-[#1A1A1A] text-xs font-medium tracking-wider uppercase hover:bg-[#1A1A1A] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingBag size={14} />
            В корзину
          </button>
          <a
            href={`https://t.me/estetflora?text=${telegramMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center p-2.5 bg-[#229ED9] text-white hover:bg-[#1a8fbe] transition-colors"
            title="Заказать в Telegram"
          >
            <Send size={14} />
          </a>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-[#1A1A1A] hover:text-[#7C2D3E] transition-colors leading-snug mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-[#1A1A1A]">
            {displayPrice.toLocaleString("ru-RU")} ₽
          </span>
          {(priceOld || (product.isBouquetOfDay && priceOld)) && priceOld && priceOld > displayPrice && (
            <span className="text-sm text-gray-400 line-through">
              {priceOld.toLocaleString("ru-RU")} ₽
            </span>
          )}
          {product.isBouquetOfDay && (
            <span className="text-xs text-[#C9A84C] font-medium">
              Цена дня
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
