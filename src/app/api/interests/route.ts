import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/interests/received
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

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "received"; // received | sent
  const status = searchParams.get("status"); // PENDING, ACCEPTED, REJECTED

  const where: any = {};
  if (type === "received") {
    where.receiverId = profile.id;
  } else {
    where.senderId = profile.id;
  }
  if (status) where.status = status;

  const interests = await prisma.interest.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      sender: { select: { profileId: true, displayName: true, age: true, community: true, city: true, state: true, education: true, profilePhotos: { where: { isPrimary: true }, take: 1 } } },
      receiver: { select: { profileId: true, displayName: true, age: true, community: true, city: true, state: true, education: true, profilePhotos: { where: { isPrimary: true }, take: 1 } } },
    },
  });

  return NextResponse.json({ success: true, data: interests });
}

// POST /api/interests — Send interest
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
  const { receiverId, message } = body;

  // Check not sending to self
  if (receiverId === profile.id) {
    return NextResponse.json({ success: false, error: "Cannot send interest to yourself" }, { status: 400 });
  }

  // Check for existing interest
  const existing = await prisma.interest.findUnique({
    where: { senderId_receiverId: { senderId: profile.id, receiverId } },
  });
  if (existing) {
    return NextResponse.json({ success: false, error: "Interest already sent" }, { status: 400 });
  }

  const interest = await prisma.interest.create({
    data: { senderId: profile.id, receiverId, message: message || null },
  });

  // Update sender's count
  await prisma.profile.update({
    where: { id: profile.id },
    data: { interestsSent: { increment: 1 } },
  });

  // Update receiver's count
  await prisma.profile.update({
    where: { id: receiverId },
    data: { interestsReceived: { increment: 1 } },
  });

  return NextResponse.json({ success: true, data: interest }, { status: 201 });
}
