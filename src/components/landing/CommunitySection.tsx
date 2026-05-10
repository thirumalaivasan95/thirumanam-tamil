import React from "react";

export function CommunitySection() {
  return (
    <section className="w-full py-20 bg-jasmine-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display text-kumkum mb-12">
          உங்கள் சமூகம், உங்கள் இணை
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4">
          {["Brahmin", "Mudaliar", "Gounder", "Nadar", "Naidu", "Chettiar", "Pillai", "Vellalar", "Thevar", "Yadava"].map((community) => (
            <div key={community} className="px-6 py-3 bg-white rounded-full shadow-sm hover:shadow-md cursor-pointer border border-gray-100 transition-all hover:border-kumkum/30 hover:text-kumkum">
              <span className="font-medium">{community}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
