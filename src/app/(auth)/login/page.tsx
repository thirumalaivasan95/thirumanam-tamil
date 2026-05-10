import { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to ThirumanamTamil - The #1 South Indian Matrimony Platform",
};

export default function LoginPage() {
  return (
    <>
      <LoginForm />
      <p className="text-center text-sm text-muted-foreground mt-8">
        New to ThirumanamTamil?{" "}
        <Link href="/signup" className="text-kumkum font-medium hover:underline">
          Register Free
        </Link>
      </p>
    </>
  );
}
