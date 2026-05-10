import * as z from "zod";
import {
  Religion,
  Community,
  Education,
  Occupation,
  BodyType,
  ComplexionType,
  MaritalStatus,
  Diet,
  SmokingHabit,
  DrinkingHabit,
  FamilyType,
} from "@prisma/client";

export const profileWizardSchema = z.object({
  // Step 1: Basic Info
  creatingFor: z.enum(["SELF", "SON", "DAUGHTER", "BROTHER", "SISTER", "RELATIVE"]),
  firstName: z.string().min(2).max(50).regex(/^[a-zA-Z\s]+$/, "Only letters allowed"),
  lastName: z.string().min(1).max(50),
  gender: z.enum(["MALE", "FEMALE"]),
  dateOfBirth: z.date()
    .min(new Date("1950-01-01"))
    .max(new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000), "Must be 18+"),
  timeOfBirth: z.string().optional(),
  placeOfBirth: z.string().optional(),

  // Step 2: Religion & Community
  religion: z.nativeEnum(Religion),
  community: z.nativeEnum(Community),
  subCaste: z.string().max(100).optional(),
  gotra: z.string().max(100).optional(),
  nativeLanguage: z.string().default("Tamil"),

  // Step 3: Location
  country: z.string().default("India"),
  state: z.string().min(2, "State is required"),
  district: z.string().min(2, "District is required"),
  city: z.string().min(2, "City is required").max(100),
  pincode: z.string().regex(/^\d{6}$/, "Must be 6 digits").optional().or(z.literal("")),
  showLocationOnMap: z.boolean().default(true),

  // Step 4: Education & Career
  education: z.nativeEnum(Education),
  educationDetails: z.string().max(200).optional(),
  occupation: z.nativeEnum(Occupation),
  occupationDetails: z.string().max(200).optional(),
  annualIncomeLPA: z.number().min(0).max(1000).optional(),
  workLocation: z.string().optional(),

  // Step 5: Physical Appearance
  heightCm: z.number().min(120).max(220),
  weightKg: z.number().min(30).max(200).optional(),
  bodyType: z.nativeEnum(BodyType).optional(),
  complexion: z.nativeEnum(ComplexionType).optional(),
  physicalDisability: z.boolean().default(false),
  disabilityDetails: z.string().optional(),

  // Step 6: Lifestyle & Family
  maritalStatus: z.nativeEnum(MaritalStatus),
  diet: z.nativeEnum(Diet).optional(),
  smoking: z.nativeEnum(SmokingHabit).default("NEVER"),
  drinking: z.nativeEnum(DrinkingHabit).default("NEVER"),
  fatherName: z.string().max(100).optional(),
  fatherOccupation: z.nativeEnum(Occupation).optional(),
  motherName: z.string().max(100).optional(),
  motherOccupation: z.nativeEnum(Occupation).optional(),
  familyType: z.nativeEnum(FamilyType).optional(),
  numberOfBrothers: z.number().min(0).optional(),
  numberOfSisters: z.number().min(0).optional(),

  // Step 7: Partner Preferences
  preferredAgeMin: z.number().min(18).max(70),
  preferredAgeMax: z.number().min(18).max(70),
  preferredReligion: z.array(z.nativeEnum(Religion)).optional(),
  preferredCommunity: z.array(z.nativeEnum(Community)).optional(),
  preferredEducation: z.array(z.nativeEnum(Education)).optional(),
  preferredOccupation: z.array(z.nativeEnum(Occupation)).optional(),
  partnerExpectations: z.string().max(1000).optional(),
});

export type ProfileWizardFormData = z.infer<typeof profileWizardSchema>;
