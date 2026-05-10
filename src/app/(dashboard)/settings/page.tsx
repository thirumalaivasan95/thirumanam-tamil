import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account settings",
};

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto animate-fade-in space-y-6">
      <h1 className="text-2xl font-display font-bold">Settings</h1>

      {/* Account Settings */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <h2 className="font-semibold">Account</h2>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
            <div className="flex gap-2 mt-1">
              <input type="tel" value="+91 98765 43210" readOnly className="flex-1 p-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50" />
              <button className="px-4 py-2 text-sm text-kumkum font-medium border border-kumkum/30 rounded-xl hover:bg-kumkum/5">Change</button>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <div className="flex gap-2 mt-1">
              <input type="email" placeholder="Add email address" className="flex-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum" />
              <button className="px-4 py-2 text-sm text-kumkum font-medium border border-kumkum/30 rounded-xl hover:bg-kumkum/5">Verify</button>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <h2 className="font-semibold">Privacy</h2>
        <div className="space-y-4">
          {[
            { label: "Show phone number to matches", defaultChecked: false },
            { label: "Show email to matches", defaultChecked: false },
            { label: "Show location on map", defaultChecked: true },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between">
              <span className="text-sm">{s.label}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={s.defaultChecked} className="sr-only peer" />
                <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-kumkum after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
              </label>
            </div>
          ))}
          <div>
            <label className="text-sm font-medium text-muted-foreground">Profile Visibility</label>
            <select className="w-full mt-1 p-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-kumkum">
              <option value="ALL">Visible to all members</option>
              <option value="PREMIUM">Visible to premium members only</option>
              <option value="NONE">Hidden</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <h2 className="font-semibold">Notifications</h2>
        <div className="space-y-4">
          {[
            { label: "New match found", defaultChecked: true },
            { label: "Interest received", defaultChecked: true },
            { label: "Messages", defaultChecked: true },
            { label: "Profile views", defaultChecked: false },
            { label: "Daily match digest email", defaultChecked: true },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between">
              <span className="text-sm">{s.label}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={s.defaultChecked} className="sr-only peer" />
                <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-kumkum after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl border border-red-200 p-6 shadow-sm space-y-4">
        <h2 className="font-semibold text-red-600">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Delete Account</p>
            <p className="text-xs text-muted-foreground">Permanently delete your account and all data</p>
          </div>
          <button className="px-4 py-2 text-sm bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
