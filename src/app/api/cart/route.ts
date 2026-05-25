import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json(
        { error: "กรุณาเข้าสู่ระบบ" },
        { status: 401 }
      );
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: user.id },
      include: {
        product: {
          include: {
            seller: { select: { id: true, name: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const total = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    return NextResponse.json({ cartItems, total });
  } catch {
    return NextResponse.json(
      { error: "ไม่สามารถโหลดตะกร้าได้" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json(
        { error: "กรุณาเข้าสู่ระบบ" },
        { status: 401 }
      );
    }

    const { productId, quantity = 1 } = await request.json();

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product || !product.isActive) {
      return NextResponse.json(
        { error: "ไม่พบสินค้า" },
        { status: 404 }
      );
    }

    if (product.sellerId === user.id) {
      return NextResponse.json(
        { error: "ไม่สามารถเพิ่มสินค้าของตัวเองลงตะกร้า" },
        { status: 400 }
      );
    }

    const cartItem = await prisma.cartItem.upsert({
      where: {
        userId_productId: { userId: user.id, productId },
      },
      update: { quantity: { increment: quantity } },
      create: { userId: user.id, productId, quantity },
      include: { product: true },
    });

    return NextResponse.json({ cartItem }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "ไม่สามารถเพิ่มสินค้าลงตะกร้าได้" },
      { status: 500 }
    );
  }
}
