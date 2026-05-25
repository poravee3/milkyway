"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { User, Package, ShoppingCart, MessageCircle, Star } from "lucide-react";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  bio: string | null;
  role: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg">กรุณาเข้าสู่ระบบ</p>
        <Link
          href="/login"
          className="inline-block mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          เข้าสู่ระบบ
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
            <User className="h-10 w-10 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-500">{user.email}</p>
            {user.bio && <p className="text-gray-600 mt-1">{user.bio}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/orders"
            className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-indigo-50 transition"
          >
            <Package className="h-8 w-8 text-indigo-600" />
            <div>
              <p className="font-medium text-gray-900">คำสั่งซื้อ</p>
              <p className="text-sm text-gray-500">ดูประวัติการสั่งซื้อ</p>
            </div>
          </Link>

          <Link
            href="/cart"
            className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-indigo-50 transition"
          >
            <ShoppingCart className="h-8 w-8 text-indigo-600" />
            <div>
              <p className="font-medium text-gray-900">ตะกร้า</p>
              <p className="text-sm text-gray-500">ดูสินค้าในตะกร้า</p>
            </div>
          </Link>

          <Link
            href="/chat"
            className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-indigo-50 transition"
          >
            <MessageCircle className="h-8 w-8 text-indigo-600" />
            <div>
              <p className="font-medium text-gray-900">แชท</p>
              <p className="text-sm text-gray-500">ข้อความของฉัน</p>
            </div>
          </Link>

          <Link
            href="/sell"
            className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-indigo-50 transition"
          >
            <Star className="h-8 w-8 text-indigo-600" />
            <div>
              <p className="font-medium text-gray-900">ขายสินค้า</p>
              <p className="text-sm text-gray-500">ลงขายสินค้าใหม่</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
