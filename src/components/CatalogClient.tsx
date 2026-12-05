"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, ChevronDown, Send } from "lucide-react";
import ProductCard from "./ProductCard";
import Header from "./Header";
import Footer from "./Footer";
import Link from "next/link";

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

interface Category {
  id: number;
  name: string;
  slug: string;
}

const colorOptions = [
  { value: "red", label: "Красный", color: "#C41E3A" },
  { value: "pink", label: "Розовый", color: "#FF69B4" },
  { value: "white", label: "Белый", color: "#F5F5F5" },
  { value: "yellow", label: "Жёлтый", color: "#FFD700" },
  { value: "coral", label: "Коралловый", color: "#FF6B6B" },
  { value: "lilac", label: "Сиреневый", color: "#B57EDC" },
  { value: "blue", label: "Голубой", color: "#87CEEB" },
  { value: "burgundy", label: "Бордовый", color: "#800020" },
];

const sortOptions = [
  { value: "popular", label: "По популярности" },
  { value: "new", label: "Сначала новые" },
  { value: "price_asc", label: "Цена: по возрастанию" },
  { value: "price_desc", label: "Цена: по убыванию" },
];

interface CatalogClientProps {
  initialCategory?: string;
}

export default function CatalogClient({ initialCategory }: CatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");
  const [category, setCategory] = useState(initialCategory || searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (search) params.set("search", search);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      params.set("sort", sort);
      params.set("page", page.toString());
      params.set("limit", "12");

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data.products || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [category, search, minPrice, maxPrice, sort, page]);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  const clearFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setCategory(initialCategory || "");
    setSort("popular");
    setPage(1);
  };

  const hasFilters = search || minPrice || maxPrice || (!initialCategory && category);

  const currentCategory = categories.find((c) => c.slug === category);

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#FAF7F2] pt-24">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#7C2D3E]">Главная</Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-[#7C2D3E]">Каталог</Link>
            {currentCategory && (
              <>
                <span>/</span>
                <span className="text-[#1A1A1A]">{currentCategory.name}</span>
              </>
            )}
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-serif text-4xl font-normal text-[#1A1A1A] mb-2">
              {currentCategory ? currentCategory.name : "Каталог"}
            </h1>
            <p className="text-gray-500 text-sm">
              {loading ? "Загрузка..." : `${total} ${total === 1 ? "товар" : total < 5 ? "товара" : "товаров"}`}
            </p>
          </div>

          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <aside className={`${filtersOpen ? "fixed inset-0 z-50 bg-white overflow-auto" : "hidden"} lg:block lg:static lg:w-60 xl:w-72 flex-shrink-0`}>
              <div className="p-6 lg:p-0">
                <div className="flex items-center justify-between mb-6 lg:hidden">
                  <h2 className="font-semibold">Фильтры</h2>
                  <button onClick={() => setFiltersOpen(false)}>
                    <X size={20} />
                  </button>
                </div>

                {/* Category filter */}
                <div className="mb-6">
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-400 mb-3">Категория</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => { setCategory(""); setPage(1); }}
                      className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors ${!category || category === initialCategory ? "text-[#7C2D3E] font-medium bg-[#F9EEF0]" : "text-gray-600 hover:text-[#7C2D3E]"}`}
                    >
                      Все категории
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => { setCategory(cat.slug); setPage(1); }}
                        className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors ${category === cat.slug ? "text-[#7C2D3E] font-medium bg-[#F9EEF0]" : "text-gray-600 hover:text-[#7C2D3E]"}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price range */}
                <div className="mb-6 pt-6 border-t border-[#E8E2D9]">
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-400 mb-3">Цена, ₽</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="От"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-[#E8E2D9] bg-white focus:outline-none focus:border-[#7C2D3E]"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="number"
                      placeholder="До"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-[#E8E2D9] bg-white focus:outline-none focus:border-[#7C2D3E]"
                    />
                  </div>
                  <button
                    onClick={() => { setPage(1); fetchProducts(); }}
                    className="mt-2 w-full py-2 text-xs font-medium tracking-wider uppercase bg-[#1A1A1A] text-white hover:bg-[#2D2D2D] transition-colors"
                  >
                    Применить
                  </button>
                </div>

                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-2 text-sm text-[#7C2D3E] hover:text-[#9B3A50] transition-colors mt-2"
                  >
                    <X size={14} />
                    Сбросить фильтры
                  </button>
                )}
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Top bar */}
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-[#E8E2D9] text-sm font-medium text-gray-700 hover:border-[#7C2D3E] transition-colors"
                >
                  <SlidersHorizontal size={16} />
                  Фильтры
                </button>

                <form onSubmit={handleSearch} className="flex-1 relative">
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Поиск по каталогу..."
                    className="w-full pl-10 pr-4 py-2.5 border border-[#E8E2D9] bg-white text-sm focus:outline-none focus:border-[#7C2D3E] transition-colors"
                  />
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </form>

                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => { setSort(e.target.value); setPage(1); }}
                    className="appearance-none pl-3 pr-8 py-2.5 border border-[#E8E2D9] bg-white text-sm focus:outline-none focus:border-[#7C2D3E] transition-colors"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Products grid */}
              {loading ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="aspect-[4/5] shimmer" />
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-24">
                  <p className="text-6xl mb-4">🌸</p>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-2">Ничего не найдено</h3>
                  <p className="text-gray-500 text-sm mb-6">Попробуйте изменить параметры фильтрации</p>
                  <button onClick={clearFilters} className="btn-outline">Сбросить фильтры</button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-10">
                      <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="px-4 py-2 text-sm border border-[#E8E2D9] disabled:opacity-40 hover:border-[#7C2D3E] transition-colors"
                      >
                        ←
                      </button>
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setPage(i + 1)}
                          className={`px-4 py-2 text-sm transition-colors ${
                            page === i + 1
                              ? "bg-[#7C2D3E] text-white border border-[#7C2D3E]"
                              : "border border-[#E8E2D9] hover:border-[#7C2D3E]"
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="px-4 py-2 text-sm border border-[#E8E2D9] disabled:opacity-40 hover:border-[#7C2D3E] transition-colors"
                      >
                        →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <a
        href="https://t.me/estetflora"
        target="_blank"
        rel="noopener noreferrer"
        className="tg-sticky"
      >
        <Send size={16} />
        Telegram
      </a>
    </>
  );
}


