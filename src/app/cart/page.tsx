"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    images: string;
    seller: { id: string; name: string };
  };
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/cart");
        if (res.ok && !cancelled) {
          const data = await res.json();
          setCartItems(data.cartItems);
          setTotal(data.total);
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const fetchCart = async () => {
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        setCartItems(data.cartItems);
        setTotal(data.total);
      }
    } catch {
      // ignore
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) return;
    try {
      await fetch(`/api/cart/${itemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      fetchCart();
    } catch {
      console.error("Failed to update quantity");
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      await fetch(`/api/cart/${itemId}`, { method: "DELETE" });
      fetchCart();
    } catch {
      console.error("Failed to remove item");
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-24 bg-gray-200 rounded-xl"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">ตะกร้าสินค้า</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl">
          <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">ตะกร้าของคุณว่างเปล่า</p>
          <Link
            href="/products"
            className="inline-block mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            เลือกซื้อสินค้า
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => {
            const images: string[] = JSON.parse(item.product.images || "[]");
            const imageUrl =
              images[0] ||
              `https://placehold.co/100x100/e2e8f0/64748b?text=${encodeURIComponent(item.product.name.slice(0, 5))}`;
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.product.id}`}
                    className="font-medium text-gray-900 hover:text-indigo-600 truncate block"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-gray-500">
                    ผู้ขาย: {item.product.seller.name}
                  </p>
                  <p className="font-semibold text-indigo-600">
                    {formatPrice(item.product.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="p-1 border border-gray-300 rounded hover:bg-gray-50"
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-medium">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    className="p-1 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-bold text-gray-900 w-28 text-right">
                  {formatPrice(item.product.price * item.quantity)}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            );
          })}

          <div className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">รวมทั้งหมด</span>
              <span className="text-2xl font-bold text-indigo-600">
                {formatPrice(total)}
              </span>
            </div>
            <Link
              href="/checkout"
              className="block w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-medium text-center"
            >
              ดำเนินการสั่งซื้อ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
