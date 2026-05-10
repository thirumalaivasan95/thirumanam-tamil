import React from "react";

export function FeaturesSection() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-display text-center mb-16">
          Why ThirumanamTamil?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: "🤖", title: "AI Matchmaking", desc: "Smart algorithm considers community, horoscope, location, and more" },
            { icon: "✅", title: "Verified Profiles", desc: "Every profile verified with government ID" },
            { icon: "🔮", title: "Horoscope Matching", desc: "Traditional jathagam compatibility with modern analysis" },
            { icon: "📍", title: "Location-Based Matches", desc: "Find profiles from your district and nearby areas" },
            { icon: "🔒", title: "Privacy First", desc: "Your photos only visible to verified members" },
            { icon: "📱", title: "Mobile Friendly", desc: "Seamless experience on any device" },
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-2xl bg-jasmine-white border border-gray-100 hover:shadow-card transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
