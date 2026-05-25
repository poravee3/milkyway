"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  ShoppingCart,
  MessageCircle,
  ChevronLeft,
  User,
} from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";

interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: { id: string; name: string; avatar: string | null };
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string;
  category: string;
  condition: string;
  stock: number;
  createdAt: string;
  seller: {
    id: string;
    name: string;
    avatar: string | null;
    bio: string | null;
  };
  reviews: Review[];
  avgRating: number;
  reviewCount: number;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.product);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      });
      if (res.ok) {
        alert("เพิ่มลงตะกร้าแล้ว!");
      } else {
        const data = await res.json();
        alert(data.error || "กรุณาเข้าสู่ระบบ");
      }
    } catch {
      alert("เกิดข้อผิดพลาด");
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      const res = await fetch(`/api/products/${id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, comment }),
      });
      if (res.ok) {
        const data = await res.json();
        setProduct((prev) =>
          prev
            ? {
                ...prev,
                reviews: [data.review, ...prev.reviews],
                reviewCount: prev.reviewCount + 1,
                avgRating:
                  (prev.avgRating * prev.reviewCount + rating) /
                  (prev.reviewCount + 1),
              }
            : null
        );
        setComment("");
        setRating(5);
      } else {
        const data = await res.json();
        alert(data.error || "ไม่สามารถเพิ่มรีวิวได้");
      }
    } catch {
      alert("เกิดข้อผิดพลาด");
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-square bg-gray-200 rounded-xl" />
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-6 bg-gray-200 rounded w-1/4" />
              <div className="h-20 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">ไม่พบสินค้า</h1>
        <Link href="/products" className="text-indigo-600 mt-4 inline-block">
          กลับไปหน้าสินค้า
        </Link>
      </div>
    );
  }

  const images: string[] = JSON.parse(product.images || "[]");
  const imageUrl =
    images[0] ||
    `https://placehold.co/600x600/e2e8f0/64748b?text=${encodeURIComponent(product.name.slice(0, 10))}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="flex items-center text-gray-600 hover:text-indigo-600 mb-6 transition"
      >
        <ChevronLeft className="h-5 w-5 mr-1" />
        กลับ
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <div className="flex items-center mt-2 space-x-2">
            {product.avgRating > 0 && (
              <>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-5 w-5 ${
                        s <= Math.round(product.avgRating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.avgRating.toFixed(1)} ({product.reviewCount} รีวิว)
                </span>
              </>
            )}
          </div>

          <p className="text-3xl font-bold text-indigo-600 mt-4">
            {formatPrice(product.price)}
          </p>

          <div className="mt-4 space-y-2 text-sm text-gray-600">
            <p>
              <span className="font-medium">สภาพ:</span>{" "}
              {product.condition === "new" ? "ใหม่" : "มือสอง"}
            </p>
            <p>
              <span className="font-medium">คงเหลือ:</span> {product.stock}{" "}
              ชิ้น
            </p>
            <p>
              <span className="font-medium">ลงขายเมื่อ:</span>{" "}
              {formatDate(product.createdAt)}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-2">รายละเอียด</h3>
            <p className="text-gray-600 whitespace-pre-wrap">
              {product.description}
            </p>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-medium flex items-center justify-center gap-2"
            >
              <ShoppingCart className="h-5 w-5" />
              เพิ่มลงตะกร้า
            </button>
            <Link
              href={`/chat?userId=${product.seller.id}`}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2 text-gray-700"
            >
              <MessageCircle className="h-5 w-5" />
              แชท
            </Link>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">
                {product.seller.name}
              </p>
              {product.seller.bio && (
                <p className="text-sm text-gray-500">{product.seller.bio}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          รีวิวสินค้า ({product.reviewCount})
        </h2>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">เขียนรีวิว</h3>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                คะแนน
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        s <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ความคิดเห็น
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="เขียนรีวิวของคุณ..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={reviewLoading}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {reviewLoading ? "กำลังส่ง..." : "ส่งรีวิว"}
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {product.reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {review.user.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatDate(review.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${
                      s <= review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))}
          {product.reviews.length === 0 && (
            <p className="text-gray-500 text-center py-8">
              ยังไม่มีรีวิว เป็นคนแรกที่รีวิวสินค้านี้
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
