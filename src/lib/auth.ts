import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  session: { strategy: "jwt" },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "mock-client-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "mock-client-secret",
      profile(profile) {
        return {
          id: profile.sub,
          email: profile.email,
          name: profile.name,
          image: profile.picture,
          role: "USER",
          isEmailVerified: true,
          isActive: true,
        };
      },
    }),
    CredentialsProvider({
      name: "Phone OTP",
      credentials: {
        phoneNumber: { label: "Phone", type: "tel" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.phoneNumber || !credentials?.otp) {
          throw new Error("Phone number and OTP are required");
        }

        // Mock verification for development
        if (credentials.otp === "123456") {
          let user = await prisma.user.findUnique({
            where: { phoneNumber: credentials.phoneNumber },
          });

          if (!user) {
            user = await prisma.user.create({
              data: {
                phoneNumber: credentials.phoneNumber,
                isPhoneVerified: true,
                isActive: true,
                role: "USER",
              },
            });
          }

          return {
            id: user.id,
            phoneNumber: user.phoneNumber,
            role: user.role,
          };
        }

        throw new Error("Invalid OTP");
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
        (session.user as any).phoneNumber = token.phoneNumber;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.phoneNumber = (user as any).phoneNumber;
      }
      return token;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login?error=true",
  },
};
