import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "My Matches",
  description: "View your best matches based on community, horoscope, and preferences",
};

export default function MatchesPage() {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in space-y-6">
      <h1 className="text-2xl font-display font-bold">My Matches</h1>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 overflow-x-auto">
        {["All Matches", "Daily Picks", "Mutual", "Premium", "Near Me"].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              i === 0
                ? "bg-white text-kumkum shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Match Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all group">
            <div className="h-56 bg-gray-100 relative overflow-hidden">
              {/* Match Score Badge */}
              <div className="absolute top-2 right-2 bg-kumkum text-white text-xs px-2.5 py-1 rounded-full font-semibold">
                {85 + (i % 15)}% Match
              </div>
              {i % 4 === 0 && (
                <div className="absolute top-2 left-2 bg-turmeric text-xs px-2 py-0.5 rounded-full font-medium">
                  ⭐ Premium
                </div>
              )}
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <Link href={`/profile/TN-BR-2026-${String(i + 1).padStart(6, "0")}`} className="text-white text-sm font-medium flex items-center gap-1">
                  View Profile <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm">Profile {i + 1}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {24 + (i % 8)} yrs, 5'{2 + (i % 6)}" • {["Chennai", "Coimbatore", "Madurai", "Salem"][i % 4]}
              </p>
              <p className="text-xs text-kumkum mt-0.5">
                {["Brahmin - Iyer", "Mudaliar", "Gounder", "Nadar", "Pillai"][i % 5]} • {["B.E", "MBBS", "MBA", "M.Sc", "B.Com"][i % 5]}
              </p>

              {/* Match Breakdown Mini */}
              <div className="mt-3 flex gap-1">
                {[
                  { label: "Community", pct: 90 + (i % 10) },
                  { label: "Location", pct: 70 + (i % 20) },
                  { label: "Horoscope", pct: 60 + (i % 30) },
                ].map((cat) => (
                  <div key={cat.label} className="flex-1">
                    <div className="w-full bg-gray-100 h-1 rounded-full">
                      <div className="bg-kumkum h-full rounded-full" style={{ width: `${cat.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-1.5 bg-kumkum text-white text-xs rounded-lg font-medium hover:bg-kumkum-600 transition-colors">
                  Send Interest
                </button>
                <button className="py-1.5 px-3 border border-gray-200 text-xs rounded-lg hover:bg-gray-50 transition-colors">
                  ★
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
