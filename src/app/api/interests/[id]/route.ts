import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// PUT /api/interests/[id] — Accept or Reject
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { status } = body; // ACCEPTED or REJECTED

  if (!["ACCEPTED", "REJECTED"].includes(status)) {
    return NextResponse.json({ success: false, error: "Invalid status" }, { status: 400 });
  }

  const interest = await prisma.interest.findUnique({ where: { id } });
  if (!interest) {
    return NextResponse.json({ success: false, error: "Interest not found" }, { status: 404 });
  }

  const updated = await prisma.interest.update({
    where: { id },
    data: { status, respondedAt: new Date() },
  });

  // If accepted, create a conversation
  if (status === "ACCEPTED") {
    const existing = await prisma.conversation.findFirst({
      where: {
        OR: [
          { participantA: interest.senderId, participantB: interest.receiverId },
          { participantA: interest.receiverId, participantB: interest.senderId },
        ],
      },
    });

    if (!existing) {
      await prisma.conversation.create({
        data: {
          participantA: interest.senderId,
          participantB: interest.receiverId,
        },
      });
    }
  }

  return NextResponse.json({ success: true, data: updated });
}

// DELETE /api/interests/[id] — Withdraw interest
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await prisma.interest.update({
    where: { id },
    data: { status: "WITHDRAWN" },
  });

  return NextResponse.json({ success: true });
}
