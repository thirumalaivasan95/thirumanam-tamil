import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/shortlists
export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });

  const shortlists = await prisma.shortlist.findMany({
    where: { ownerId: profile.id },
    orderBy: { createdAt: "desc" },
    include: {
      target: { select: { profileId: true, displayName: true, age: true, community: true, city: true, state: true, education: true, profilePhotos: { where: { isPrimary: true }, take: 1 } } },
    },
  });

  return NextResponse.json({ success: true, data: shortlists });
}

// POST /api/shortlists — Add to shortlist
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });

  const { targetId, note } = await request.json();

  const existing = await prisma.shortlist.findUnique({
    where: { ownerId_targetId: { ownerId: profile.id, targetId } },
  });
  if (existing) return NextResponse.json({ success: false, error: "Already shortlisted" }, { status: 400 });

  const shortlist = await prisma.shortlist.create({
    data: { ownerId: profile.id, targetId, note: note || null },
  });

  return NextResponse.json({ success: true, data: shortlist }, { status: 201 });
}
