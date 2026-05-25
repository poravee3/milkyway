"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Search } from "lucide-react";

const CATEGORIES = [
  { name: "ทั้งหมด", slug: "" },
  { name: "อิเล็กทรอนิกส์", slug: "electronics" },
  { name: "แฟชั่น", slug: "fashion" },
  { name: "บ้านและสวน", slug: "home" },
  { name: "กีฬา", slug: "sports" },
  { name: "หนังสือ", slug: "books" },
  { name: "ยานพาหนะ", slug: "vehicles" },
  { name: "สุขภาพ", slug: "health" },
  { name: "อื่นๆ", slug: "other" },
];

interface Product {
  id: string;
  name: string;
  price: number;
  images: string;
  category: string;
  condition: string;
  seller: { id: string; name: string; avatar: string | null };
  avgRating: number;
  reviewCount: number;
}

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sort, setSort] = useState("newest");
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function fetchProducts() {
      setLoading(true);
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (search) params.set("search", search);
      params.set("sort", sort);

      try {
        const res = await fetch(`/api/products?${params}`);
        const data = await res.json();
        if (!cancelled) {
          setProducts(data.products || []);
          setTotal(data.total || 0);
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchProducts();
    return () => { cancelled = true; };
  }, [category, search, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">หมวดหมู่</h3>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setCategory(cat.slug)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                    category === cat.slug
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="ค้นหาสินค้า..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="newest">ใหม่ล่าสุด</option>
              <option value="price_asc">ราคาต่ำ - สูง</option>
              <option value="price_desc">ราคาสูง - ต่ำ</option>
            </select>
          </div>

          <p className="text-sm text-gray-500 mb-4">พบ {total} สินค้า</p>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl">
              <p className="text-gray-500">ไม่พบสินค้าที่ค้นหา</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
