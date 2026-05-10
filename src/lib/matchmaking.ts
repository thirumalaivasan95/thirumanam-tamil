import type { Profile } from "@prisma/client";
import type { MatchScore } from "@/types/profile";

const EDU_LEVELS: Record<string, number> = {
  SCHOOL_10TH: 1, SCHOOL_12TH: 2, DIPLOMA: 3,
  BACHELOR_ARTS: 4, BACHELOR_SCIENCE: 4, BACHELOR_COMMERCE: 4, BACHELOR_EDUCATION: 4,
  BACHELOR_ENGINEERING: 5, BACHELOR_LAW: 5, BACHELOR_MEDICINE: 6,
  MASTER_ARTS: 6, MASTER_SCIENCE: 6, MASTER_COMMERCE: 6,
  MASTER_ENGINEERING: 7, MASTER_BUSINESS_ADMIN: 7, MASTER_LAW: 7, MASTER_MEDICINE: 8,
  DOCTORATE_PHD: 9, DOCTORATE_MEDICINE: 10, OTHERS_EDUCATION: 3,
};

const NEARBY: Record<string, string[]> = {
  "Tamil Nadu": ["Kerala", "Karnataka", "Andhra Pradesh"],
  "Andhra Pradesh": ["Tamil Nadu", "Telangana", "Karnataka"],
  Karnataka: ["Tamil Nadu", "Kerala", "Andhra Pradesh", "Telangana"],
  Kerala: ["Tamil Nadu", "Karnataka"],
};

export function calculateMatchScore(a: Profile, b: Profile): MatchScore {
  const breakdown = {
    community: scoreCommunity(a, b),
    location: scoreLocation(a, b),
    education: scoreEducation(a, b),
    age: scoreAge(a, b),
    lifestyle: scoreLifestyle(a, b),
    horoscope: scoreHoroscope(a, b),
  };
  return { total: Object.values(breakdown).reduce((s, v) => s + v, 0), breakdown };
}

function scoreCommunity(a: Profile, b: Profile): number {
  if (a.preferredCommunity.length > 0 && a.preferredCommunity.includes(b.community)) return 30;
  if (a.preferredCommunity.length === 0 && a.religion === b.religion) return 20;
  if (a.preferredReligion.length > 0 && a.preferredReligion.includes(b.religion)) return 10;
  return 0;
}

function scoreLocation(a: Profile, b: Profile): number {
  if (a.city === b.city) return 20;
  if (a.district === b.district) return 15;
  if (a.state === b.state) return 10;
  if (NEARBY[a.state]?.includes(b.state)) return 5;
  return 2;
}

function scoreAge(a: Profile, b: Profile): number {
  const age = b.age;
  if (age >= (a.preferredAgeMin ?? 18) && age <= (a.preferredAgeMax ?? 70)) return 10;
  const diff = Math.min(Math.abs(age - (a.preferredAgeMin ?? 18)), Math.abs(age - (a.preferredAgeMax ?? 70)));
  return diff <= 2 ? 5 : 0;
}

function scoreEducation(a: Profile, b: Profile): number {
  if (a.preferredEducation.length === 0) return 10;
  if (a.preferredEducation.includes(b.education)) return 15;
  const pLvl = Math.max(...a.preferredEducation.map(e => EDU_LEVELS[e] ?? 0));
  const diff = Math.abs(pLvl - (EDU_LEVELS[b.education] ?? 0));
  if (diff === 1) return 10;
  if (diff === 2) return 5;
  return 0;
}

function scoreHoroscope(a: Profile, b: Profile): number {
  if (!a.raasi || !b.raasi) return 7;
  let s = a.raasi === b.raasi ? 5 : 3;
  if (a.dhosham !== null && b.dhosham !== null) s += a.dhosham === b.dhosham ? 5 : 2;
  else s += 3;
  return Math.min(s + 3, 15);
}

function scoreLifestyle(a: Profile, b: Profile): number {
  let s = 0;
  if (a.preferredDiet.length === 0 || (b.diet && a.preferredDiet.includes(b.diet))) s += 5;
  if (b.smoking === "NEVER") s += 3; else if (b.smoking === "SOCIALLY") s += 1;
  if (b.drinking === "NEVER") s += 2;
  return Math.min(s, 10);
}
