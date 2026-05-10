import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateProfileId } from "@/lib/profileId";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/profiles — List profiles with filters & pagination
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const gender = searchParams.get("gender");
  const community = searchParams.get("community");
  const state = searchParams.get("state");
  const religion = searchParams.get("religion");

  const where: any = { status: "ACTIVE" };
  if (gender) where.gender = gender;
  if (community) where.community = community;
  if (state) where.state = state;
  if (religion) where.religion = religion;

  const [profiles, total] = await Promise.all([
    prisma.profile.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { lastActiveAt: "desc" },
      include: { profilePhotos: { where: { isPrimary: true }, take: 1 } },
    }),
    prisma.profile.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: profiles,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

// POST /api/profiles — Create new profile (wizard submit)
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const userId = (session.user as any).id;

  // Check if profile already exists
  const existing = await prisma.profile.findUnique({ where: { userId } });
  if (existing) {
    return NextResponse.json({ success: false, error: "Profile already exists" }, { status: 400 });
  }

  // Generate profile ID
  const profileId = await generateProfileId(body.state || "Tamil Nadu", body.community);

  // Calculate age
  const dob = new Date(body.dateOfBirth);
  const age = Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

  const profile = await prisma.profile.create({
    data: {
      profileId,
      userId,
      firstName: body.firstName,
      lastName: body.lastName,
      displayName: `${body.firstName} ${body.lastName.charAt(0)}.`,
      gender: body.gender,
      dateOfBirth: dob,
      age,
      timeOfBirth: body.timeOfBirth || null,
      placeOfBirth: body.placeOfBirth || null,
      religion: body.religion,
      community: body.community,
      subCaste: body.subCaste || null,
      gotra: body.gotra || null,
      nativeLanguage: body.nativeLanguage || "Tamil",
      state: body.state,
      district: body.district,
      city: body.city,
      pincode: body.pincode || null,
      education: body.education,
      educationDetails: body.educationDetails || null,
      occupation: body.occupation,
      occupationDetails: body.occupationDetails || null,
      annualIncomeLPA: body.annualIncomeLPA || null,
      workLocation: body.workLocation || null,
      heightCm: body.heightCm || null,
      weightKg: body.weightKg || null,
      bodyType: body.bodyType || null,
      complexion: body.complexion || null,
      physicalDisability: body.physicalDisability || false,
      maritalStatus: body.maritalStatus || "NEVER_MARRIED",
      diet: body.diet || null,
      smoking: body.smoking || "NEVER",
      drinking: body.drinking || "NEVER",
      fatherName: body.fatherName || null,
      fatherOccupation: body.fatherOccupation || null,
      motherName: body.motherName || null,
      motherOccupation: body.motherOccupation || null,
      familyType: body.familyType || null,
      numberOfBrothers: body.numberOfBrothers ?? null,
      numberOfSisters: body.numberOfSisters ?? null,
      preferredAgeMin: body.preferredAgeMin || null,
      preferredAgeMax: body.preferredAgeMax || null,
      preferredReligion: body.preferredReligion || [],
      preferredCommunity: body.preferredCommunity || [],
      preferredEducation: body.preferredEducation || [],
      preferredOccupation: body.preferredOccupation || [],
      partnerExpectations: body.partnerExpectations || null,
      status: "PENDING_VERIFICATION",
      profileCompleteness: 45,
    },
  });

  return NextResponse.json({ success: true, data: profile }, { status: 201 });
}
