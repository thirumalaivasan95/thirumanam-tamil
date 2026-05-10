import React from "react";

export function FeaturedProfilesSection() {
  return (
    <section className="w-full py-20 bg-jasmine-white relative">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display text-kumkum mb-2">
          இன்றைய சிறப்பு சுயவிவரங்கள்
        </h2>
        <p className="text-muted-foreground mb-12">
          Premium verified members from your community
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Placeholders for cards */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-card h-80 flex items-center justify-center border border-kumkum/10">
              <span className="text-muted-foreground">Profile Card {i}</span>
            </div>
          ))}
        </div>
        
        <button className="mt-12 px-8 py-3 bg-white border-2 border-kumkum text-kumkum rounded-xl font-medium hover:bg-kumkum/5 transition-colors">
          View All Profiles →
        </button>
      </div>
    </section>
  );
}
