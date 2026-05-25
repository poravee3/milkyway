"use client";

import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    images: string;
    category: string;
    condition: string;
    seller: { id: string; name: string; avatar: string | null };
    avgRating: number;
    reviewCount: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const images: string[] = JSON.parse(product.images || "[]");
  const imageUrl =
    images[0] ||
    `https://placehold.co/400x300/e2e8f0/64748b?text=${encodeURIComponent(product.name.slice(0, 10))}`;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      if (res.ok) {
        alert("เพิ่มลงตะกร้าแล้ว!");
      } else {
        const data = await res.json();
        alert(data.error || "ไม่สามารถเพิ่มลงตะกร้าได้");
      }
    } catch {
      alert("เกิดข้อผิดพลาด");
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
        <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-900 truncate group-hover:text-indigo-600 transition">
            {product.name}
          </h3>
          <div className="flex items-center mt-1 space-x-1">
            {product.avgRating > 0 && (
              <>
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm text-gray-600">
                  {product.avgRating.toFixed(1)}
                </span>
                <span className="text-sm text-gray-400">
                  ({product.reviewCount})
                </span>
              </>
            )}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-lg font-bold text-indigo-600">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={handleAddToCart}
              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
              title="เพิ่มลงตะกร้า"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {product.category}
            </span>
            <span className="text-xs text-gray-400">{product.seller.name}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
