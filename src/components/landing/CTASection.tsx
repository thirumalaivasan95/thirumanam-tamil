import React from "react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="w-full py-24 bg-hero-gradient text-white text-center">
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-display mb-6">
          Ready to Find Your Life Partner?
        </h2>
        <p className="text-xl text-white/90 mb-10">
          Join 50,000+ happy members today — It's FREE!
        </p>
        
        <Link 
          href="/signup" 
          className="inline-block px-8 py-4 bg-turmeric hover:bg-turmeric-dark text-foreground text-lg font-semibold rounded-2xl shadow-card transition-all"
        >
          Register Now — It's Free
        </Link>
        
        <p className="mt-6 text-sm text-white/80">
          Already a member? <Link href="/login" className="underline hover:text-white">Sign In</Link>
        </p>
      </div>
    </section>
  );
}
