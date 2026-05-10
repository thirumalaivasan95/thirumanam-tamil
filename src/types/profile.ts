// Types shared across the application (Section 3 — types/)

import type {
  Profile,
  User,
  ProfilePhoto,
  Interest,
  Conversation,
  Message,
  Notification,
  Subscription,
  SuccessStory,
  Gender,
  Religion,
  Community,
  Education,
  Occupation,
  MaritalStatus,
  BodyType,
  ComplexionType,
  Diet,
  SmokingHabit,
  DrinkingHabit,
  Raasi,
  Nakshatra,
  SubscriptionTier,
  InterestStatus,
  ProfileStatus,
} from "@prisma/client";

// Re-export Prisma enums for convenience
export type {
  Gender,
  Religion,
  Community,
  Education,
  Occupation,
  MaritalStatus,
  BodyType,
  ComplexionType,
  Diet,
  SmokingHabit,
  DrinkingHabit,
  Raasi,
  Nakshatra,
  SubscriptionTier,
  InterestStatus,
  ProfileStatus,
};

/** Minimal profile for cards, lists, search results */
export interface ProfileSummary {
  id: string;
  profileId: string;
  displayName: string;
  age: number;
  gender: Gender;
  heightCm: number | null;
  community: Community;
  religion: Religion;
  education: Education;
  occupation: Occupation;
  city: string;
  state: string;
  annualIncomeLPA: number | null;
  maritalStatus: MaritalStatus;
  primaryPhotoUrl: string | null;
  primaryPhotoThumbnail: string | null;
  isVerified: boolean;
  isPremium: boolean;
  status: ProfileStatus;
  subscriptionTier: SubscriptionTier;
  lastActiveAt: Date;
}

/** Full profile data (profile view page) */
export interface ProfileFull extends ProfileSummary {
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  timeOfBirth: string | null;
  placeOfBirth: string | null;

  weightKg: number | null;
  bodyType: BodyType | null;
  complexion: ComplexionType | null;
  physicalDisability: boolean;
  disabilityDetails: string | null;

  subCaste: string | null;
  gotra: string | null;
  kuladeivam: string | null;
  nativeLanguage: string;
  otherLanguages: string[];

  hasChildren: boolean;
  numberOfChildren: number | null;

  educationDetails: string | null;
  occupationDetails: string | null;
  workLocation: string | null;

  district: string;
  pincode: string | null;
  coordinates: { lat: number; lng: number } | null;
  showLocationOnMap: boolean;

  diet: Diet | null;
  smoking: SmokingHabit;
  drinking: DrinkingHabit;
  interests: string[];

  fatherName: string | null;
  fatherOccupation: Occupation | null;
  motherName: string | null;
  motherOccupation: Occupation | null;
  familyType: string | null;
  familyStatus: string | null;
  numberOfBrothers: number | null;
  brothersMarried: number | null;
  numberOfSisters: number | null;
  sistersMarried: number | null;
  familyLocation: string | null;

  raasi: Raasi | null;
  nakshatra: Nakshatra | null;
  padam: number | null;
  lagnam: string | null;
  dhosham: boolean | null;
  dhoshamType: string | null;
  horoscopeNotes: string | null;
  horoscopeImageUrl: string | null;
  planetaryPositions: Record<string, string> | null;

  preferredAgeMin: number | null;
  preferredAgeMax: number | null;
  preferredHeightMin: number | null;
  preferredHeightMax: number | null;
  preferredReligion: Religion[];
  preferredCommunity: Community[];
  preferredMarital: MaritalStatus[];
  preferredEducation: Education[];
  preferredOccupation: Occupation[];
  preferredIncome: number | null;
  preferredLocation: string[];
  preferredDiet: Diet[];
  partnerExpectations: string | null;

  aboutMe: string | null;
  aboutFamily: string | null;

  profilePhotos: ProfilePhoto[];
  profileCompleteness: number;
  profileViews: number;
  createdAt: Date;
}

/** Match result with score breakdown */
export interface MatchResult {
  profile: ProfileSummary;
  score: MatchScore;
}

export interface MatchScore {
  total: number; // 0-100
  breakdown: {
    community: number; // 0-30
    location: number; // 0-20
    education: number; // 0-15
    age: number; // 0-10
    lifestyle: number; // 0-10
    horoscope: number; // 0-15
  };
}

/** Porutham (horoscope compatibility) result */
export interface PoruthamResult {
  name: string;
  nameTa: string;
  isMatched: boolean;
  description: string;
  importance: "HIGH" | "MEDIUM" | "LOW";
}

/** API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/** Paginated API response */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
