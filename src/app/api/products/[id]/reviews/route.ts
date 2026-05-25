import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(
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

    const { id: productId } = await params;
    const { rating, comment } = await request.json();

    if (!rating || !comment) {
      return NextResponse.json(
        { error: "กรุณากรอกคะแนนและความคิดเห็น" },
        { status: 400 }
      );
    }

    const existingReview = await prisma.review.findUnique({
      where: { userId_productId: { userId: user.id, productId } },
    });

    if (existingReview) {
      return NextResponse.json(
        { error: "คุณได้รีวิวสินค้านี้แล้ว" },
        { status: 400 }
      );
    }

    const review = await prisma.review.create({
      data: {
        rating: parseInt(rating.toString()),
        comment,
        userId: user.id,
        productId,
      },
      include: {
        user: { select: { id: true, name: true, avatar: true } },
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "ไม่สามารถเพิ่มรีวิวได้" },
      { status: 500 }
    );
  }
}
