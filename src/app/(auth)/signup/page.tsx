import { Metadata } from "next";
import { SignupForm } from "@/components/auth/SignupForm";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register Free",
  description: "Join ThirumanamTamil - Create your free matrimony profile today",
};

export default function SignupPage() {
  return (
    <>
      <SignupForm />
      <p className="text-center text-sm text-muted-foreground mt-8">
        Already have an account?{" "}
        <Link href="/login" className="text-kumkum font-medium hover:underline">
          Sign In
        </Link>
      </p>
    </>
  );
}
