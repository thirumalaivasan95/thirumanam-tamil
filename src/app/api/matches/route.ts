import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { calculateMatchScore } from "@/lib/matchmaking";

// GET /api/matches — Get matches for current user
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
  const type = searchParams.get("type") || "all"; // all, daily, mutual
  const limit = parseInt(searchParams.get("limit") || "20");

  // Get opposite gender candidates
  const targetGender = profile.gender === "MALE" ? "FEMALE" : "MALE";

  const candidates = await prisma.profile.findMany({
    where: {
      status: "ACTIVE",
      gender: targetGender,
      id: { not: profile.id },
    },
    take: 100, // Fetch pool for scoring
    include: { profilePhotos: { where: { isPrimary: true }, take: 1 } },
  });

  // Score all candidates
  const scored = candidates.map((c) => ({
    profile: c,
    score: calculateMatchScore(profile, c),
  }));

  // Sort by match score
  scored.sort((a, b) => b.score.total - a.score.total);

  // Apply type filter
  let results = scored;
  if (type === "daily") {
    results = scored.slice(0, 5);
  } else {
    results = scored.slice(0, limit);
  }

  return NextResponse.json({
    success: true,
    data: results.map((r) => ({
      ...r.profile,
      matchScore: r.score,
    })),
  });
}
