import React from "react";

export function SuccessStoriesSection() {
  return (
    <section className="w-full py-20 bg-jasmine-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display text-kumkum mb-2">
          மகிழ்ச்சியான தம்பதிகள்
        </h2>
        <p className="text-muted-foreground mb-12">Happy Couples</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Placeholders */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-left hover:shadow-md transition-shadow">
              <div className="w-full h-48 bg-gray-100 rounded-xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-1">Couple {i}</h3>
              <p className="text-sm text-kumkum mb-3">Married via ThirumanamTamil</p>
              <p className="text-muted-foreground text-sm italic">"We found each other quickly and effortlessly..."</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
