import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json(
        { error: "กรุณาเข้าสู่ระบบ" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const { quantity } = await request.json();

    const cartItem = await prisma.cartItem.update({
      where: { id, userId: user.id },
      data: { quantity },
      include: { product: true },
    });

    return NextResponse.json({ cartItem });
  } catch {
    return NextResponse.json(
      { error: "ไม่สามารถอัพเดทตะกร้าได้" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json(
        { error: "กรุณาเข้าสู่ระบบ" },
        { status: 401 }
      );
    }

    const { id } = await params;

    await prisma.cartItem.delete({
      where: { id, userId: user.id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "ไม่สามารถลบสินค้าออกจากตะกร้าได้" },
      { status: 500 }
    );
  }
}
