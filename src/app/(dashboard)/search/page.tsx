import { Metadata } from "next";
import Link from "next/link";
import { Search as SearchIcon, SlidersHorizontal } from "lucide-react";

export const metadata: Metadata = {
  title: "Search Profiles",
  description: "Search and filter thousands of verified Tamil matrimony profiles",
};

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold">Search Profiles</h1>
        <button className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters — Desktop */}
        <aside className="hidden lg:block w-[320px] flex-shrink-0 space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Basic Filters</h3>

            <div className="space-y-2">
              <label className="text-sm font-medium">Looking for</label>
              <select className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option value="FEMALE">Bride</option>
                <option value="MALE">Groom</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Age Range</label>
              <div className="flex gap-2">
                <input type="number" defaultValue={21} min={18} max={70} className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
                <span className="flex items-center text-muted-foreground">to</span>
                <input type="number" defaultValue={35} min={18} max={70} className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Religion</label>
              <select className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option value="">Any Religion</option>
                <option value="HINDU">Hindu</option>
                <option value="CHRISTIAN">Christian</option>
                <option value="MUSLIM">Muslim</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Community</label>
              <select className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option value="">Any Community</option>
                <option value="BRAHMIN_IYER">Brahmin - Iyer</option>
                <option value="BRAHMIN_IYENGAR">Brahmin - Iyengar</option>
                <option value="MUDALIAR">Mudaliar</option>
                <option value="GOUNDER_KONGU">Gounder</option>
                <option value="NADAR">Nadar</option>
                <option value="NAIDU">Naidu</option>
                <option value="CHETTIAR_NATTUKOTAI">Chettiar</option>
                <option value="PILLAI">Pillai</option>
                <option value="VELLALAR">Vellalar</option>
                <option value="THEVAR_MUKKULATHOR">Thevar</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">State</label>
              <select className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option value="">Any State</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Kerala">Kerala</option>
                <option value="Andhra Pradesh">Andhra Pradesh</option>
                <option value="Telangana">Telangana</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Education</label>
              <select className="w-full p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option value="">Any Education</option>
                <option value="BACHELOR_ENGINEERING">B.E / B.Tech</option>
                <option value="BACHELOR_MEDICINE">MBBS</option>
                <option value="MASTER_BUSINESS_ADMIN">MBA</option>
                <option value="DOCTORATE_PHD">PhD</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-kumkum focus:ring-kumkum" />
              <label className="text-sm">With photo only</label>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" className="rounded border-gray-300 text-kumkum focus:ring-kumkum" />
              <label className="text-sm">Verified profiles only</label>
            </div>

            <button className="w-full py-2.5 bg-kumkum text-white rounded-xl font-medium text-sm hover:bg-kumkum-600 transition-colors flex items-center justify-center gap-2">
              <SearchIcon className="w-4 h-4" /> Search
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">Showing 1-20 of 1,247 profiles</p>
            <select className="p-2 rounded-lg border border-gray-200 text-sm outline-none">
              <option value="RELEVANCE">Sort: Relevance</option>
              <option value="NEWEST">Newest First</option>
              <option value="LAST_ACTIVE">Recently Active</option>
              <option value="AGE_ASC">Age: Low to High</option>
              <option value="AGE_DESC">Age: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
                <div className="h-52 bg-gray-100 relative">
                  <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[10px] px-2 py-0.5 rounded-full font-mono text-muted-foreground">
                    TN-BR-2026-{String(i + 1).padStart(6, "0")}
                  </span>
                  {i < 3 && (
                    <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                      ✓ Verified
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm">Profile {i + 1}</h3>
                  <p className="text-xs text-muted-foreground">
                    {22 + i} yrs, 5'{3 + (i % 5)}" • Chennai
                  </p>
                  <p className="text-xs text-kumkum mt-0.5">Brahmin - Iyer • B.E</p>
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
      </div>
    </div>
  );
}
