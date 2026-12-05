"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, Search, Phone } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/catalog", label: "Каталог" },
  { href: "/catalog/bouquets", label: "Букеты" },
  { href: "/catalog/compositions", label: "Композиции" },
  { href: "/catalog/boxes", label: "В коробках" },
  { href: "/delivery", label: "Доставка" },
  { href: "/journal", label: "Журнал" },
  { href: "/about", label: "О нас" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        {/* Top bar */}
        <div className={`border-b transition-colors duration-300 ${isScrolled ? "border-gray-100" : "border-white/10"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-2 text-xs">
              <span className={`transition-colors duration-300 ${isScrolled ? "text-gray-500" : "text-white/70"}`}>
                Доставка по Москве и МО · Работаем 24/7
              </span>
              <div className="flex items-center gap-4">
                <a
                  href="tel:+74951234567"
                  className={`flex items-center gap-1 font-medium transition-colors duration-300 ${
                    isScrolled ? "text-gray-700 hover:text-[#7C2D3E]" : "text-white/90 hover:text-white"
                  }`}
                >
                  <Phone size={12} />
                  +7 (495) 123-45-67
                </a>
                <a
                  href="https://t.me/estetflora"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-300 ${
                    isScrolled ? "text-gray-700 hover:text-[#229ED9]" : "text-white/90 hover:text-white"
                  }`}
                >
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main nav */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="w-9 h-9 flex items-center justify-center border border-current rounded-full">
                <span
                  className={`text-sm font-bold font-serif transition-colors duration-300 ${
                    isScrolled ? "text-[#7C2D3E]" : "text-white"
                  }`}
                >
                  EF
                </span>
              </div>
              <div>
                <div
                  className={`text-base font-bold tracking-[0.12em] uppercase font-serif transition-colors duration-300 ${
                    isScrolled ? "text-[#1A1A1A]" : "text-white"
                  }`}
                >
                  ESTET FLORA
                </div>
                <div
                  className={`text-[9px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                    isScrolled ? "text-[#8A8A8A]" : "text-white/60"
                  }`}
                >
                  Flowers & Beauty
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-200 ${
                    isScrolled
                      ? "text-gray-600 hover:text-[#7C2D3E]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link
                href="/catalog"
                className={`hidden sm:flex p-2 rounded-full transition-colors duration-200 ${
                  isScrolled
                    ? "text-gray-600 hover:text-[#7C2D3E] hover:bg-gray-100"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Search size={20} />
              </Link>

              <Link
                href="/cart"
                className={`relative p-2 rounded-full transition-colors duration-200 ${
                  isScrolled
                    ? "text-gray-600 hover:text-[#7C2D3E] hover:bg-gray-100"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#7C2D3E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>

              <a
                href="https://t.me/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-[#7C2D3E] text-white hover:bg-[#9B3A50] transition-colors duration-200"
              >
                Заказать
              </a>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-full transition-colors duration-200 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#7C2D3E] hover:bg-[#F9EEF0] rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                <a
                  href="tel:+74951234567"
                  className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-700"
                >
                  <Phone size={16} />
                  +7 (495) 123-45-67
                </a>
                <a
                  href="https://t.me/estetflora"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center"
                >
                  Написать в Telegram
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
