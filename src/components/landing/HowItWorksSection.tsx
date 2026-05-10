import React from "react";

export function HowItWorksSection() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-16">
          எப்படி செயல்படுகிறது? <span className="text-kumkum text-2xl block mt-2">How It Works</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
          
          {[
            { step: 1, icon: "📝", title: "Register Free", desc: "Create your free profile in 5 minutes" },
            { step: 2, icon: "🔍", title: "Browse Matches", desc: "View thousands of verified profiles matching your preferences" },
            { step: 3, icon: "💌", title: "Express Interest", desc: "Send interest to profiles you like" },
            { step: 4, icon: "💍", title: "Get Married", desc: "Connect, meet, and start your beautiful journey" },
          ].map((item) => (
            <div key={item.step} className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-jasmine-cream border-2 border-turmeric flex items-center justify-center text-3xl mb-4 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm max-w-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
