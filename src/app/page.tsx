import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

const CATEGORIES = [
  { name: "อิเล็กทรอนิกส์", icon: "💻", slug: "electronics" },
  { name: "แฟชั่น", icon: "👗", slug: "fashion" },
  { name: "บ้านและสวน", icon: "🏡", slug: "home" },
  { name: "กีฬา", icon: "⚽", slug: "sports" },
  { name: "หนังสือ", icon: "📚", slug: "books" },
  { name: "ยานพาหนะ", icon: "🚗", slug: "vehicles" },
  { name: "สุขภาพ", icon: "💊", slug: "health" },
  { name: "อื่นๆ", icon: "📦", slug: "other" },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: {
      seller: { select: { id: true, name: true, avatar: true } },
      reviews: { select: { rating: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  const productsWithRating = products.map((p) => ({
    ...p,
    avgRating:
      p.reviews.length > 0
        ? p.reviews.reduce((sum, r) => sum + r.rating, 0) / p.reviews.length
        : 0,
    reviewCount: p.reviews.length,
  }));

  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              ยินดีต้อนรับสู่ MarketThai
            </h1>
            <p className="text-xl text-indigo-100 mb-8">
              ซื้อขายสินค้าออนไลน์ ง่าย สะดวก ปลอดภัย
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/products"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
              >
                เลือกซื้อสินค้า
              </Link>
              <Link
                href="/sell"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                เริ่มขายสินค้า
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">หมวดหมู่สินค้า</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition"
            >
              <span className="text-3xl mb-2">{cat.icon}</span>
              <span className="text-sm font-medium text-gray-700">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">สินค้าล่าสุด</h2>
          <Link
            href="/products"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            ดูทั้งหมด →
          </Link>
        </div>
        {productsWithRating.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsWithRating.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl">
            <p className="text-gray-500 text-lg">
              ยังไม่มีสินค้า — เริ่มลงขายสินค้าของคุณเลย!
            </p>
            <Link
              href="/sell"
              className="inline-block mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              ลงขายสินค้า
            </Link>
          </div>
        )}
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            ทำไมต้อง MarketThai?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">ปลอดภัย 100%</h3>
              <p className="text-gray-600">
                ระบบรักษาความปลอดภัยระดับสูง ข้อมูลของคุณปลอดภัย
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">จัดส่งรวดเร็ว</h3>
              <p className="text-gray-600">
                สินค้าจัดส่งถึงบ้านคุณอย่างรวดเร็วและปลอดภัย
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">แชทกับผู้ขาย</h3>
              <p className="text-gray-600">
                สอบถามรายละเอียดสินค้ากับผู้ขายได้โดยตรง
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
