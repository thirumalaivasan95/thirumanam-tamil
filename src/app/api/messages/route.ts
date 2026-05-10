import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/messages — List conversations
export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) {
    return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });
  }

  const conversations = await prisma.conversation.findMany({
    where: {
      OR: [{ participantA: profile.id }, { participantB: profile.id }],
      isActive: true,
    },
    orderBy: { lastMessageAt: "desc" },
    include: {
      profileA: { select: { profileId: true, displayName: true, city: true, profilePhotos: { where: { isPrimary: true }, take: 1 } } },
      profileB: { select: { profileId: true, displayName: true, city: true, profilePhotos: { where: { isPrimary: true }, take: 1 } } },
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  return NextResponse.json({ success: true, data: conversations });
}

// POST /api/messages — Send a message
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) {
    return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });
  }

  const body = await request.json();
  const { conversationId, content } = body;

  if (!conversationId || !content?.trim()) {
    return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
  }

  // Verify user is a participant
  const conversation = await prisma.conversation.findUnique({ where: { id: conversationId } });
  if (!conversation || (conversation.participantA !== profile.id && conversation.participantB !== profile.id)) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }

  const message = await prisma.message.create({
    data: { conversationId, senderId: profile.id, content: content.trim() },
  });

  // Update conversation lastMessageAt
  await prisma.conversation.update({
    where: { id: conversationId },
    data: { lastMessageAt: new Date() },
  });

  return NextResponse.json({ success: true, data: message }, { status: 201 });
}
