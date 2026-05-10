import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Horoscope Compatibility",
  description: "Check horoscope compatibility with 10 Porutham analysis",
};

const RAASIS = [
  { en: "Mesha", ta: "மேஷம்" }, { en: "Rishabha", ta: "ரிஷபம்" },
  { en: "Mithuna", ta: "மிதுனம்" }, { en: "Kataka", ta: "கடகம்" },
  { en: "Simha", ta: "சிம்மம்" }, { en: "Kanni", ta: "கன்னி" },
  { en: "Thulam", ta: "துலாம்" }, { en: "Viruchigam", ta: "விருச்சிகம்" },
  { en: "Dhanusu", ta: "தனுசு" }, { en: "Makara", ta: "மகரம்" },
  { en: "Kumbha", ta: "கும்பம்" }, { en: "Meenam", ta: "மீனம்" },
];

const PORUTHAMS = [
  { name: "Dina Porutham", nameTa: "தின பொருத்தம்", desc: "Star Compatibility", importance: "HIGH", matched: true },
  { name: "Gana Porutham", nameTa: "கண பொருத்தம்", desc: "Nature Compatibility", importance: "HIGH", matched: true },
  { name: "Mahendra Porutham", nameTa: "மஹேந்திர பொருத்தம்", desc: "Prosperity", importance: "MEDIUM", matched: true },
  { name: "Sthree Deergha", nameTa: "ஸ்திரீ தீர்க்க", desc: "Longevity", importance: "HIGH", matched: false },
  { name: "Yoni Porutham", nameTa: "யோனி பொருத்தம்", desc: "Physical Compatibility", importance: "MEDIUM", matched: true },
  { name: "Rasi Porutham", nameTa: "ராசி பொருத்தம்", desc: "Zodiac Sign", importance: "HIGH", matched: true },
  { name: "Rajju Porutham", nameTa: "ரஜ்ஜு பொருத்தம்", desc: "Life Span", importance: "HIGH", matched: true },
  { name: "Vedha Porutham", nameTa: "வேத பொருத்தம்", desc: "Obstacles", importance: "MEDIUM", matched: true },
  { name: "Varna Porutham", nameTa: "வர்ண பொருத்தம்", desc: "Spiritual Nature", importance: "LOW", matched: false },
  { name: "Vasya Porutham", nameTa: "வச்ய பொருத்தம்", desc: "Magnetic Influence", importance: "MEDIUM", matched: true },
];

export default function HoroscopePage() {
  const matchCount = PORUTHAMS.filter(p => p.matched).length;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-display font-bold">🔮 Horoscope Compatibility Checker</h1>
        <p className="text-sm text-muted-foreground mt-1">Check 10 Porutham compatibility based on Tamil astrology</p>
      </div>

      {/* Input Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {["My Horoscope", "Partner's Horoscope"].map((title, panelIdx) => (
          <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-semibold mb-4">{title}</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Raasi (ராசி)</label>
                <select className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                  <option value="">Select Raasi</option>
                  {RAASIS.map(r => (
                    <option key={r.en} value={r.en}>{r.en} ({r.ta})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Nakshatra (நட்சத்திரம்)</label>
                <select className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                  <option value="">Select Nakshatra</option>
                  <option>Ashwini</option><option>Bharani</option><option>Krithigai</option>
                  <option>Rohini</option><option>Mrigashirsham</option><option>Thiruvadirai</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Padam</label>
                <div className="flex gap-2 mt-1">
                  {[1, 2, 3, 4].map(p => (
                    <button key={p} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-kumkum/10 hover:border-kumkum transition-colors">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300 text-kumkum focus:ring-kumkum" />
                <label className="text-sm">Chevvai / Mangal Dosham</label>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button className="px-8 py-3 bg-kumkum text-white rounded-xl font-semibold hover:bg-kumkum-600 transition-colors shadow-card">
          🔮 Check Compatibility
        </button>
      </div>

      {/* Results */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-green-500 mb-3">
            <span className="text-2xl font-display font-bold text-green-600">{matchCount}/10</span>
          </div>
          <h2 className="text-xl font-display font-bold">Good Compatibility</h2>
          <p className="text-sm text-muted-foreground">{matchCount} out of 10 Poruthams matched</p>
        </div>

        <div className="space-y-3">
          {PORUTHAMS.map((p, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-jasmine-white">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                p.matched ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
              }`}>
                {p.matched ? "✓" : "✗"}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-sm">{p.name}</h4>
                  <span className="text-xs font-tamil text-muted-foreground">({p.nameTa})</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                    p.importance === "HIGH" ? "bg-red-100 text-red-700" :
                    p.importance === "MEDIUM" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {p.importance}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
