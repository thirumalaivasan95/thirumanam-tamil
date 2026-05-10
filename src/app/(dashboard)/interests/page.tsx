import { Metadata } from "next";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Interests",
  description: "Manage your sent and received interests",
};

export default function InterestsPage() {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-6">
      <h1 className="text-2xl font-display font-bold">Interests</h1>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        {["Received (5)", "Sent (12)"].map((tab, i) => (
          <button
            key={tab}
            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              i === 0 ? "bg-white text-kumkum shadow-sm" : "text-muted-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {["All", "Pending", "Accepted", "Rejected"].map((f, i) => (
          <button
            key={f}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              i === 0
                ? "bg-kumkum text-white"
                : "bg-gray-100 text-muted-foreground hover:bg-gray-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Interest Cards */}
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-semibold text-sm">Profile {i + 1}</h3>
                {i < 2 && <span className="text-[10px] px-1.5 py-0.5 bg-turmeric-light text-turmeric-dark rounded font-medium">Premium</span>}
              </div>
              <p className="text-xs text-muted-foreground">
                {25 + i} yrs • B.Tech • {["Chennai", "Coimbatore", "Madurai", "Salem", "Erode"][i]} • {["Brahmin", "Gounder", "Nadar", "Mudaliar", "Pillai"][i]}
              </p>
              {i === 0 && (
                <p className="text-xs text-foreground mt-1 italic">"Hi! I found your profile interesting. Would love to connect."</p>
              )}
              <p className="text-[10px] text-muted-foreground mt-1">{i + 1} day{i > 0 ? "s" : ""} ago</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button className="p-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors" title="Accept">
                <Check className="w-4 h-4" />
              </button>
              <button className="p-2.5 border border-gray-200 rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors" title="Decline">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
