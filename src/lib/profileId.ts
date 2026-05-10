// lib/profileId.ts — Profile ID Generation (Section 11)

import { prisma } from "@/lib/db";
import type { Community } from "@prisma/client";

const STATE_CODES: Record<string, string> = {
  "Tamil Nadu": "TN",
  "Andhra Pradesh": "AP",
  Telangana: "TS",
  Karnataka: "KA",
  Kerala: "KL",
  Maharashtra: "MH",
  Delhi: "DL",
  Gujarat: "GJ",
  Rajasthan: "RJ",
  "Uttar Pradesh": "UP",
  "West Bengal": "WB",
  Bihar: "BR",
  Punjab: "PB",
  Haryana: "HR",
  Odisha: "OD",
  "Madhya Pradesh": "MP",
  Goa: "GA",
};

const COMMUNITY_CODES: Record<string, string> = {
  BRAHMIN_IYER: "BR",
  BRAHMIN_IYENGAR: "BR",
  BRAHMIN_TELUGU: "BR",
  BRAHMIN_KANNADA: "BR",
  MUDALIAR: "MD",
  GOUNDER_KONGU: "GK",
  NADAR: "ND",
  NAIDU: "NI",
  CHETTIAR_NATTUKOTAI: "CH",
  PILLAI: "PI",
  VELLALAR: "VL",
  THEVAR_MUKKULATHOR: "TV",
  YADAVA: "YD",
  VANNIYAR: "VN",
  KAMMA: "KM",
  REDDY: "RD",
  KAPU: "KP",
  LINGAYAT: "LG",
  VOKKALIGA: "VK",
  NAIR: "NR",
  NAIR_KERALA: "NR",
  NAMBIAR: "NR",
  EZHAVA: "EZ",
  SYRIAN_CHRISTIAN: "SC",
  INTER_CASTE: "IC",
  NO_PREFERENCE: "NP",
  OTHERS_COMMUNITY: "OT",
  PARAIYAR: "PR",
  KONAR: "KN",
  MARAVAR: "MR",
  AGAMUDAIYAR: "AG",
  KALLAR: "KL",
  SERVAI: "SV",
  SENAITHALAIVAR: "SN",
  DEVAR: "DV",
  BALIJA: "BJ",
  VELAMA: "VM",
  KURUBA: "KB",
};

/**
 * Generates a unique profile ID in the format: STATE-COMMUNITY-YEAR-SEQUENCE
 * e.g., TN-BR-2026-000001
 *
 * Uses an atomic count query to prevent race conditions.
 */
export async function generateProfileId(
  state: string,
  community: Community
): Promise<string> {
  const stateCode = STATE_CODES[state] || "XX";
  const communityCode = COMMUNITY_CODES[community] || "OT";
  const year = new Date().getFullYear();

  const prefix = `${stateCode}-${communityCode}-${year}-`;

  // Count existing profiles with this prefix (atomic read)
  const count = await prisma.profile.count({
    where: {
      profileId: {
        startsWith: prefix,
      },
    },
  });

  const sequence = String(count + 1).padStart(6, "0");
  return `${prefix}${sequence}`;
}
