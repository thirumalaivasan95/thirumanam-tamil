import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET /api/search — Advanced search with all filters
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  const where: any = { status: "ACTIVE" };

  // Basic filters
  const gender = searchParams.get("gender");
  if (gender) where.gender = gender;

  const ageFrom = searchParams.get("ageFrom");
  const ageTo = searchParams.get("ageTo");
  if (ageFrom || ageTo) {
    where.age = {};
    if (ageFrom) where.age.gte = parseInt(ageFrom);
    if (ageTo) where.age.lte = parseInt(ageTo);
  }

  const heightFrom = searchParams.get("heightFrom");
  const heightTo = searchParams.get("heightTo");
  if (heightFrom || heightTo) {
    where.heightCm = {};
    if (heightFrom) where.heightCm.gte = parseInt(heightFrom);
    if (heightTo) where.heightCm.lte = parseInt(heightTo);
  }

  // Community filters
  const religion = searchParams.get("religion");
  if (religion) where.religion = { in: religion.split(",") };

  const community = searchParams.get("community");
  if (community) where.community = { in: community.split(",") };

  // Location filters
  const state = searchParams.get("state");
  if (state) where.state = { in: state.split(",") };

  const district = searchParams.get("district");
  if (district) where.district = { in: district.split(",") };

  const city = searchParams.get("city");
  if (city) where.city = { in: city.split(",") };

  // Education & Career
  const education = searchParams.get("education");
  if (education) where.education = { in: education.split(",") };

  const occupation = searchParams.get("occupation");
  if (occupation) where.occupation = { in: occupation.split(",") };

  // Marital Status
  const maritalStatus = searchParams.get("maritalStatus");
  if (maritalStatus) where.maritalStatus = { in: maritalStatus.split(",") };

  // Horoscope
  const raasi = searchParams.get("raasi");
  if (raasi) where.raasi = { in: raasi.split(",") };

  // Profile quality
  const withPhoto = searchParams.get("withPhoto");
  if (withPhoto === "true") {
    where.profilePhotos = { some: {} };
  }

  const isVerified = searchParams.get("isVerified");
  if (isVerified === "true") where.isVerified = true;

  // Sorting
  const sortBy = searchParams.get("sortBy") || "RELEVANCE";
  let orderBy: any = { lastActiveAt: "desc" };
  if (sortBy === "NEWEST") orderBy = { createdAt: "desc" };
  else if (sortBy === "AGE_ASC") orderBy = { age: "asc" };
  else if (sortBy === "AGE_DESC") orderBy = { age: "desc" };

  const [profiles, total] = await Promise.all([
    prisma.profile.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy,
      include: {
        profilePhotos: { where: { isPrimary: true }, take: 1 },
      },
    }),
    prisma.profile.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: profiles,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}
