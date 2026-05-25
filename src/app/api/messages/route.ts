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

    const conversations = await prisma.message.findMany({
      where: {
        OR: [{ senderId: user.id }, { receiverId: user.id }],
      },
      include: {
        sender: { select: { id: true, name: true, avatar: true } },
        receiver: { select: { id: true, name: true, avatar: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const contactMap = new Map<
      string,
      {
        user: { id: string; name: string; avatar: string | null };
        lastMessage: string;
        lastMessageAt: Date;
        unread: number;
      }
    >();

    for (const msg of conversations) {
      const otherUser =
        msg.senderId === user.id ? msg.receiver : msg.sender;
      if (!contactMap.has(otherUser.id)) {
        const unreadCount = conversations.filter(
          (m) =>
            m.senderId === otherUser.id &&
            m.receiverId === user.id &&
            !m.isRead
        ).length;
        contactMap.set(otherUser.id, {
          user: otherUser,
          lastMessage: msg.content,
          lastMessageAt: msg.createdAt,
          unread: unreadCount,
        });
      }
    }

    return NextResponse.json({
      conversations: Array.from(contactMap.values()),
    });
  } catch {
    return NextResponse.json(
      { error: "ไม่สามารถโหลดข้อความได้" },
      { status: 500 }
    );
  }
}
