"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { ChevronLeft, Package } from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";

interface OrderDetail {
  id: string;
  status: string;
  totalAmount: number;
  shippingName: string;
  shippingAddress: string;
  shippingPhone: string;
  paymentMethod: string;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    price: number;
    product: {
      id: string;
      name: string;
      images: string;
      seller: { id: string; name: string };
    };
  }[];
}

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  PENDING: { label: "รอดำเนินการ", color: "bg-yellow-100 text-yellow-800" },
  CONFIRMED: { label: "ยืนยันแล้ว", color: "bg-blue-100 text-blue-800" },
  SHIPPED: { label: "จัดส่งแล้ว", color: "bg-purple-100 text-purple-800" },
  DELIVERED: { label: "ส่งถึงแล้ว", color: "bg-green-100 text-green-800" },
  CANCELLED: { label: "ยกเลิก", color: "bg-red-100 text-red-800" },
};

const PAYMENT_MAP: Record<string, string> = {
  COD: "เก็บเงินปลายทาง",
  BANK: "โอนเงินผ่านธนาคาร",
  PROMPTPAY: "พร้อมเพย์",
};

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        const found = data.orders?.find(
          (o: OrderDetail) => o.id === id
        );
        setOrder(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-6" />
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-xl font-bold text-gray-900">ไม่พบคำสั่งซื้อ</h1>
        <Link href="/orders" className="text-indigo-600 mt-4 inline-block">
          กลับไปหน้าคำสั่งซื้อ
        </Link>
      </div>
    );
  }

  const status = STATUS_MAP[order.status] || STATUS_MAP.PENDING;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/orders"
        className="flex items-center text-gray-600 hover:text-indigo-600 mb-6 transition"
      >
        <ChevronLeft className="h-5 w-5 mr-1" />
        กลับไปหน้าคำสั่งซื้อ
      </Link>

      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            คำสั่งซื้อ #{order.id.slice(0, 8)}
          </h1>
          <p className="text-gray-500">{formatDate(order.createdAt)}</p>
        </div>
        <span
          className={`px-4 py-1.5 rounded-full text-sm font-medium ${status.color}`}
        >
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">ข้อมูลจัดส่ง</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <p>
              <span className="font-medium">ชื่อผู้รับ:</span>{" "}
              {order.shippingName}
            </p>
            <p>
              <span className="font-medium">ที่อยู่:</span>{" "}
              {order.shippingAddress}
            </p>
            <p>
              <span className="font-medium">โทรศัพท์:</span>{" "}
              {order.shippingPhone}
            </p>
            <p>
              <span className="font-medium">การชำระเงิน:</span>{" "}
              {PAYMENT_MAP[order.paymentMethod] || order.paymentMethod}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">สรุปยอด</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">จำนวนสินค้า</span>
              <span>
                {order.items.reduce((sum, i) => sum + i.quantity, 0)} ชิ้น
              </span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-2">
              <span className="font-semibold text-gray-900">รวมทั้งหมด</span>
              <span className="font-bold text-indigo-600 text-lg">
                {formatPrice(order.totalAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
        <h2 className="font-semibold text-gray-900 mb-4">รายการสินค้า</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0"
            >
              <div className="flex-1">
                <Link
                  href={`/products/${item.product.id}`}
                  className="font-medium text-gray-900 hover:text-indigo-600"
                >
                  {item.product.name}
                </Link>
                <p className="text-sm text-gray-500">
                  {formatPrice(item.price)} x {item.quantity}
                </p>
              </div>
              <p className="font-medium">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
