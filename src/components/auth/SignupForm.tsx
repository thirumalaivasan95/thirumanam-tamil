"use client";

import React, { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { OTPInput } from "./OTPInput";
import { useRouter } from "next/navigation";

export function SignupForm() {
  const router = useRouter();
  const [step, setStep] = useState<"PHONE" | "OTP">("PHONE");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0 && step === "OTP") {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown, step]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      setError("Please enter a valid 10-digit Indian mobile number");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStep("OTP");
      setCountdown(60);
    } catch (err) {
      setError("Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (otpValue: string) => {
    if (otpValue.length !== 6) return;
    
    setIsLoading(true);
    setError("");
    
    try {
      const res = await signIn("credentials", {
        phoneNumber,
        otp: otpValue,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid OTP. Please try again.");
        setOtp("");
      } else {
        // Here we ideally check if user is new or existing.
        // For the signup flow, we assume new user and redirect to profile creation.
        router.push("/signup/create-profile");
      }
    } catch (err) {
      setError("An error occurred during verification.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    setIsLoading(true);
    signIn("google", { callbackUrl: "/signup/create-profile" });
  };

  return (
    <div className="w-full space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-display font-bold text-foreground">
          {step === "PHONE" ? "Create Free Account" : "Verify Phone"}
        </h2>
        <p className="text-muted-foreground text-sm">
          {step === "PHONE"
            ? "Join South India's trusted matrimony platform"
            : `Enter the 6-digit code sent to +91 ${phoneNumber}`}
        </p>
      </div>

      {error && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-lg text-center animate-shake">
          {error}
        </div>
      )}

      {step === "PHONE" ? (
        <form onSubmit={handlePhoneSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Mobile Number
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                +91
              </span>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-kumkum focus:ring-2 focus:ring-kumkum/20 outline-none transition-all"
                placeholder="Enter 10 digit number"
                disabled={isLoading}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || phoneNumber.length !== 10}
            className="w-full bg-kumkum hover:bg-kumkum-600 text-white py-3 rounded-xl font-medium shadow-card transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Sending OTP..." : "Get OTP"}
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          <OTPInput
            length={6}
            value={otp}
            onChange={setOtp}
            onComplete={handleVerifyOTP}
            isError={!!error}
          />

          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => handleVerifyOTP(otp)}
              disabled={isLoading || otp.length !== 6}
              className="w-full bg-kumkum hover:bg-kumkum-600 text-white py-3 rounded-xl font-medium shadow-card transition-all disabled:opacity-70"
            >
              {isLoading ? "Verifying..." : "Verify & Continue"}
            </button>
            
            <button
              onClick={() => {
                if (countdown === 0) {
                  setCountdown(60);
                  setOtp("");
                }
              }}
              disabled={countdown > 0 || isLoading}
              className="text-sm font-medium text-kumkum disabled:text-muted-foreground transition-colors"
            >
              {countdown > 0 ? `Resend OTP in ${countdown}s` : "Resend OTP"}
            </button>

            <button
              onClick={() => {
                setStep("PHONE");
                setOtp("");
                setError("");
              }}
              className="text-sm text-muted-foreground hover:text-foreground mt-2"
            >
              Change Phone Number
            </button>
          </div>
        </div>
      )}

      {step === "PHONE" && (
        <>
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 mx-4 text-muted-foreground text-sm">Or</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <button
            onClick={handleGoogleSignup}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium text-foreground"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Sign up with Google
          </button>
        </>
      )}

      <p className="text-xs text-center text-muted-foreground mt-6">
        By continuing, you agree to our{" "}
        <a href="/terms" className="text-kumkum hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="/privacy" className="text-kumkum hover:underline">
          Privacy Policy
        </a>
      </p>
    </div>
  );
}
