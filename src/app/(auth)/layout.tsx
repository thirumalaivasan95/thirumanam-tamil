import React from "react";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-jasmine-white">
      {/* Left Side - Visual/Branding (Hidden on mobile) */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-hero-gradient relative overflow-hidden p-12">
        <div className="absolute inset-0 bg-kolam-pattern opacity-10 bg-repeat bg-[length:100px_100px]" />
        <div className="relative z-10 text-white text-center max-w-md">
          <h1 className="text-5xl font-display mb-6">
            Thirumanam<span className="text-turmeric">Tamil</span>
          </h1>
          <p className="text-xl mb-8 font-body opacity-90">
            உங்கள் இல்லத்தரசி / இல்லத்தரசன் — உங்கள் ஊரிலேயே
          </p>
          <div className="space-y-4 text-left bg-black/20 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span>Free Registration</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span>50,000+ Verified Profiles</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span>100% Privacy Protection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-3xl shadow-card border border-kumkum/10 relative">
           <div className="lg:hidden text-center mb-8">
            <h1 className="text-4xl font-display text-kumkum">
              Thirumanam<span className="text-turmeric-dark">Tamil</span>
            </h1>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
