import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-hero-gradient">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-kolam-pattern opacity-10 bg-repeat bg-[length:120px_120px]" />
      <div className="absolute inset-0 bg-black/20" /> {/* Subtle darkening for text readability */}

      {/* Floating Elements (Flowers/Petals could go here) */}
      <div className="absolute top-20 left-10 w-8 h-8 bg-white/20 rounded-full blur-xl animate-pulse-ring" />
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-turmeric/20 rounded-full blur-xl animate-pulse-ring animation-delay-2000" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center text-center mt-16">
        
        {/* Main Headings */}
        <div className="animate-slide-up mb-8 max-w-3xl">
          <h2 className="text-turmeric text-2xl md:text-3xl font-tamil mb-4">
            உங்கள் இல்லத்தரசி / இல்லத்தரசன்
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-white mb-6 leading-tight">
            Find Your Perfect <br className="hidden md:block" />Life Partner
          </h1>
          <p className="text-lg md:text-xl text-jasmine-white/90 font-body">
            South India's Most Trusted Tamil Matrimony Platform
          </p>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm font-medium text-white/80">
            <span>50,000+ Verified Profiles</span>
            <span className="w-1 h-1 bg-white/50 rounded-full" />
            <span>Free Registration</span>
            <span className="w-1 h-1 bg-white/50 rounded-full" />
            <span>AI Matchmaking</span>
          </div>
        </div>

        {/* Quick Search Widget */}
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 md:p-6 shadow-2xl animate-fade-in animation-delay-500">
          <form className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="flex flex-col text-left col-span-1">
              <label className="text-white/80 text-xs uppercase tracking-wider mb-1 pl-1">I am a</label>
              <select className="w-full bg-white text-foreground rounded-xl border-0 py-3 px-4 focus:ring-2 focus:ring-turmeric outline-none">
                <option value="MALE">Man</option>
                <option value="FEMALE">Woman</option>
              </select>
            </div>
            
            <div className="flex flex-col text-left col-span-1">
              <label className="text-white/80 text-xs uppercase tracking-wider mb-1 pl-1">Looking for</label>
              <select className="w-full bg-white text-foreground rounded-xl border-0 py-3 px-4 focus:ring-2 focus:ring-turmeric outline-none">
                <option value="FEMALE">Woman</option>
                <option value="MALE">Man</option>
              </select>
            </div>
            
            <div className="flex flex-col text-left col-span-1 md:col-span-2">
              <label className="text-white/80 text-xs uppercase tracking-wider mb-1 pl-1">Community</label>
              <select className="w-full bg-white text-foreground rounded-xl border-0 py-3 px-4 focus:ring-2 focus:ring-turmeric outline-none">
                <option value="">Any Community</option>
                <option value="BRAHMIN_IYER">Brahmin - Iyer</option>
                <option value="BRAHMIN_IYENGAR">Brahmin - Iyengar</option>
                <option value="MUDALIAR">Mudaliar</option>
                <option value="GOUNDER">Gounder</option>
                <option value="NADAR">Nadar</option>
                <option value="NAIDU">Naidu</option>
              </select>
            </div>

            <div className="flex flex-col justify-end col-span-1">
              <button type="button" className="w-full bg-kumkum hover:bg-kumkum-600 text-white rounded-xl py-3 px-4 font-medium transition-all shadow-card hover:shadow-card-hover flex items-center justify-center gap-2">
                <Search size={18} />
                Find
              </button>
            </div>
          </form>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-12 animate-fade-in animation-delay-1000">
          <div className="flex items-center gap-2 text-white/90">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">✓</div>
            <span className="font-medium text-sm md:text-base">Free Registration</span>
          </div>
          <div className="flex items-center gap-2 text-white/90">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">✓</div>
            <span className="font-medium text-sm md:text-base">Verified Profiles</span>
          </div>
          <div className="flex items-center gap-2 text-white/90">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">✓</div>
            <span className="font-medium text-sm md:text-base">Privacy Protected</span>
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-8 h-14 rounded-full border-2 border-white/30 flex justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
