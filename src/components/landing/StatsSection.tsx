import React from "react";

export function StatsSection() {
  return (
    <section className="w-full bg-[#1C0A00] text-white py-12 bg-silk-texture">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
        <div className="space-y-2">
          <div className="text-4xl md:text-5xl font-display text-turmeric">50,000+</div>
          <div className="text-sm md:text-base text-white/80">Active Profiles</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl md:text-5xl font-display text-turmeric">28</div>
          <div className="text-sm md:text-base text-white/80">Communities</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl md:text-5xl font-display text-turmeric">15,000+</div>
          <div className="text-sm md:text-base text-white/80">Success Stories</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl md:text-5xl font-display text-turmeric">10+</div>
          <div className="text-sm md:text-base text-white/80">Years of Trust</div>
        </div>
      </div>
    </section>
  );
}
