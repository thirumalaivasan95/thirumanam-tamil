import { Metadata } from "next";
import { Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Shortlisted Profiles",
  description: "Your saved and shortlisted profiles",
};

export default function ShortlistPage() {
  return (
    <div className="max-w-5xl mx-auto animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold">Shortlisted Profiles</h1>
        <p className="text-sm text-muted-foreground">12 profiles saved</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden hover:shadow-card-hover transition-all group">
            <div className="h-48 bg-gray-100 relative">
              <button className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50">
                <Trash2 className="w-3.5 h-3.5 text-red-500" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm">Profile {i + 1}</h3>
              <p className="text-xs text-muted-foreground">{24 + i} yrs, 5'{3 + (i % 4)}" • {["Chennai", "Coimbatore", "Madurai"][i % 3]}</p>
              <p className="text-xs text-kumkum mt-0.5">{["Brahmin", "Mudaliar", "Gounder"][i % 3]}</p>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-1.5 bg-kumkum text-white text-xs rounded-lg font-medium hover:bg-kumkum-600 transition-colors">
                  Send Interest
                </button>
                <button className="py-1.5 px-3 border border-gray-200 text-xs rounded-lg hover:bg-gray-50 transition-colors">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
