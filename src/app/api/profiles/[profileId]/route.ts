import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/profiles/[profileId]
export async function GET(
  request: Request,
  { params }: { params: Promise<{ profileId: string }> }
) {
  const { profileId } = await params;

  const profile = await prisma.profile.findUnique({
    where: { profileId },
    include: {
      profilePhotos: { orderBy: { sortOrder: "asc" } },
      verificationDocs: { select: { type: true, isVerified: true } },
    },
  });

  if (!profile || profile.status === "DELETED") {
    return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });
  }

  // Record view if viewing someone else's profile
  const session = await getServerSession(authOptions);
  if (session?.user) {
    const viewerId = (session.user as any).id;
    const viewerProfile = await prisma.profile.findUnique({ where: { userId: viewerId } });
    if (viewerProfile && viewerProfile.id !== profile.id) {
      await prisma.profileView.create({
        data: { viewedId: profile.id, viewerId: viewerProfile.id },
      });
      await prisma.profile.update({
        where: { id: profile.id },
        data: { profileViews: { increment: 1 } },
      });
    }
  }

  return NextResponse.json({ success: true, data: profile });
}

// PUT /api/profiles/[profileId]
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ profileId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { profileId } = await params;
  const body = await request.json();

  const profile = await prisma.profile.findUnique({ where: { profileId } });
  if (!profile || profile.userId !== (session.user as any).id) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }

  const updated = await prisma.profile.update({
    where: { profileId },
    data: {
      ...body,
      updatedAt: new Date(),
    },
  });

  return NextResponse.json({ success: true, data: updated });
}
