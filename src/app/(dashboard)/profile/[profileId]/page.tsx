import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Profile View",
  description: "View matrimony profile details",
};

export default async function ProfileViewPage({
  params,
}: {
  params: Promise<{ profileId: string }>;
}) {
  const { profileId } = await params;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr]">
          {/* Photo */}
          <div className="h-80 lg:h-full bg-gray-100 relative">
            <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-mono">
              {profileId}
            </span>
          </div>

          {/* Quick Info */}
          <div className="p-6 lg:p-8 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-display font-bold">Meenakshi S.</h1>
                  <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-medium">✓ Verified</span>
                </div>
                <p className="text-sm text-muted-foreground font-mono">{profileId}</p>
              </div>
              <div className="text-right">
                <div className="w-14 h-14 rounded-full border-4 border-kumkum flex items-center justify-center">
                  <span className="text-sm font-bold text-kumkum">87%</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">Match</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-muted-foreground">Age:</span> <strong>28 years</strong></div>
              <div><span className="text-muted-foreground">Height:</span> <strong>5'4" (163cm)</strong></div>
              <div><span className="text-muted-foreground">Location:</span> <strong>Chennai, TN 📍</strong></div>
              <div><span className="text-muted-foreground">Community:</span> <strong>Brahmin - Iyer</strong></div>
              <div><span className="text-muted-foreground">Education:</span> <strong>B.Tech, Anna University</strong></div>
              <div><span className="text-muted-foreground">Occupation:</span> <strong>Software Engineer, TCS</strong></div>
              <div><span className="text-muted-foreground">Income:</span> <strong>₹8-10 LPA</strong></div>
              <div><span className="text-muted-foreground">Status:</span> <strong>Never Married</strong></div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <button className="flex-1 py-2.5 bg-kumkum text-white rounded-xl font-medium text-sm hover:bg-kumkum-600 transition-colors">
                💌 Send Interest
              </button>
              <button className="flex-1 py-2.5 border border-gray-200 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors">
                📌 Shortlist
              </button>
              <button className="py-2.5 px-4 border border-gray-200 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                💬
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {["About", "Family", "Horoscope", "Partner Preferences", "Location"].map((tab, i) => (
            <button
              key={tab}
              className={`px-6 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                i === 0
                  ? "border-kumkum text-kumkum"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-6">
          {/* About Me */}
          <div>
            <h3 className="font-semibold mb-2">About Me</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I am a software engineer working in Chennai. I come from a well-educated,
              middle-class Brahmin family. I enjoy reading Tamil literature, classical music,
              and cooking. Looking for a well-educated, family-oriented partner who values
              traditions while embracing modern outlook.
            </p>
          </div>

          {/* Physical Details */}
          <div>
            <h3 className="font-semibold mb-3">Physical Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Height", value: "5'4\" (163cm)" },
                { label: "Weight", value: "58 kg" },
                { label: "Body Type", value: "Average" },
                { label: "Complexion", value: "Fair" },
              ].map((d) => (
                <div key={d.label} className="bg-jasmine-white rounded-xl p-3">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{d.label}</p>
                  <p className="text-sm font-medium mt-0.5">{d.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Lifestyle */}
          <div>
            <h3 className="font-semibold mb-3">Lifestyle</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { label: "Diet", value: "Vegetarian 🥬" },
                { label: "Smoking", value: "Never 🚭" },
                { label: "Drinking", value: "Never" },
              ].map((d) => (
                <div key={d.label} className="bg-jasmine-white rounded-xl p-3">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{d.label}</p>
                  <p className="text-sm font-medium mt-0.5">{d.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
