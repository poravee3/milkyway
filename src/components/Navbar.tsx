"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  ShoppingCart,
  MessageCircle,
  User,
  LogOut,
  Menu,
  X,
  Package,
  Search,
} from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition"
          >
            MarketThai
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-lg mx-8"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder="ค้นหาสินค้า..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </form>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Link
                  href="/sell"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                >
                  ลงขายสินค้า
                </Link>
                <Link
                  href="/cart"
                  className="text-gray-600 hover:text-indigo-600 transition p-2"
                  title="ตะกร้า"
                >
                  <ShoppingCart className="h-6 w-6" />
                </Link>
                <Link
                  href="/chat"
                  className="text-gray-600 hover:text-indigo-600 transition p-2"
                  title="แชท"
                >
                  <MessageCircle className="h-6 w-6" />
                </Link>
                <Link
                  href="/orders"
                  className="text-gray-600 hover:text-indigo-600 transition p-2"
                  title="คำสั่งซื้อ"
                >
                  <Package className="h-6 w-6" />
                </Link>
                <Link
                  href="/profile"
                  className="text-gray-600 hover:text-indigo-600 transition p-2"
                  title="โปรไฟล์"
                >
                  <User className="h-6 w-6" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600 transition p-2"
                  title="ออกจากระบบ"
                >
                  <LogOut className="h-6 w-6" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-600 hover:text-indigo-600 transition font-medium"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                >
                  สมัครสมาชิก
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <form onSubmit={handleSearch} className="mb-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ค้นหาสินค้า..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>
            {user ? (
              <>
                <Link
                  href="/sell"
                  className="block px-3 py-2 text-indigo-600 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  ลงขายสินค้า
                </Link>
                <Link
                  href="/cart"
                  className="block px-3 py-2 text-gray-600"
                  onClick={() => setMenuOpen(false)}
                >
                  ตะกร้าสินค้า
                </Link>
                <Link
                  href="/chat"
                  className="block px-3 py-2 text-gray-600"
                  onClick={() => setMenuOpen(false)}
                >
                  แชท
                </Link>
                <Link
                  href="/orders"
                  className="block px-3 py-2 text-gray-600"
                  onClick={() => setMenuOpen(false)}
                >
                  คำสั่งซื้อ
                </Link>
                <Link
                  href="/profile"
                  className="block px-3 py-2 text-gray-600"
                  onClick={() => setMenuOpen(false)}
                >
                  โปรไฟล์
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-red-600"
                >
                  ออกจากระบบ
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block px-3 py-2 text-gray-600"
                  onClick={() => setMenuOpen(false)}
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="block px-3 py-2 text-indigo-600 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  สมัครสมาชิก
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
