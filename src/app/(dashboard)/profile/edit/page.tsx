import { Metadata } from "next";
import { Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Edit Profile",
  description: "Update your matrimony profile details",
};

export default function ProfileEditPage() {
  return (
    <div className="max-w-3xl mx-auto animate-fade-in space-y-6">
      <h1 className="text-2xl font-display font-bold">Edit Profile</h1>

      {/* Photo Section */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="font-semibold mb-4">Profile Photos</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          <div className="aspect-[3/4] bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300 cursor-pointer hover:border-kumkum hover:bg-kumkum/5 transition-colors">
            <Camera className="w-6 h-6 text-muted-foreground" />
          </div>
          {[1, 2].map(i => (
            <div key={i} className="aspect-[3/4] bg-gray-100 rounded-xl relative">
              {i === 1 && (
                <span className="absolute bottom-1 left-1 right-1 bg-kumkum text-white text-[9px] text-center py-0.5 rounded font-medium">Primary</span>
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3">Upload up to 10 photos. Min 300x300px. JPG, PNG, WebP supported.</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {["Basic Info", "Religion & Community", "Education", "Physical", "Family", "Horoscope", "Partner Pref", "Bio"].map((tab, i) => (
            <button key={tab} className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              i === 0 ? "border-kumkum text-kumkum" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}>{tab}</button>
          ))}
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">First Name</label>
              <input type="text" defaultValue="Meenakshi" className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
            </div>
            <div>
              <label className="text-sm font-medium">Last Name</label>
              <input type="text" defaultValue="Sundaram" className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
            </div>
            <div>
              <label className="text-sm font-medium">Gender</label>
              <select className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option value="FEMALE">Female</option>
                <option value="MALE">Male</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Date of Birth</label>
              <input type="date" defaultValue="1998-05-15" className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
            </div>
            <div>
              <label className="text-sm font-medium">State</label>
              <select className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
                <option>Tamil Nadu</option><option>Karnataka</option><option>Kerala</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">City</label>
              <input type="text" defaultValue="Chennai" className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">About Me</label>
            <textarea rows={4} className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum resize-none" placeholder="Write about yourself (min 50 characters)..." />
            <p className="text-xs text-muted-foreground mt-1">0/2000 characters</p>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button className="px-6 py-2.5 bg-kumkum text-white rounded-xl text-sm font-medium hover:bg-kumkum-600 transition-colors">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
