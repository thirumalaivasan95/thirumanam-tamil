import { Metadata } from "next";
import Link from "next/link";
import { Heart, Eye, Star, Users, ArrowRight, Crown } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your ThirumanamTamil dashboard — matches, interests, and more",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fade-in">
      {/* Profile Completeness Banner */}
      <div className="bg-turmeric-light border border-turmeric/30 rounded-2xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-turmeric/20 flex items-center justify-center text-turmeric-dark text-xl">
            📝
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Complete your profile to get 5x more matches!</h3>
            <p className="text-sm text-muted-foreground">Your profile is 45% complete</p>
          </div>
        </div>
        <Link
          href="/profile/edit"
          className="hidden sm:flex items-center gap-2 px-5 py-2 bg-turmeric-dark text-white rounded-xl font-medium hover:bg-turmeric transition-colors text-sm"
        >
          Complete Profile <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Eye, label: "Profile Views", value: "24", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: Heart, label: "Interests Received", value: "8", color: "text-kumkum", bg: "bg-kumkum/10" },
          { icon: Star, label: "Shortlisted By", value: "12", color: "text-turmeric-dark", bg: "bg-turmeric-light" },
          { icon: Users, label: "Matches Found", value: "156", color: "text-green-600", bg: "bg-green-50" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-display font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Today's Matches */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-display font-bold">Today's Matches</h2>
            <p className="text-sm text-muted-foreground">Updated every morning at 6 AM</p>
          </div>
          <Link href="/matches" className="text-sm text-kumkum font-medium hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
              <div className="h-48 bg-gray-100 relative">
                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                  87% Match
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm">Profile {i}</h3>
                <p className="text-xs text-muted-foreground">28 yrs, 5'4" • Chennai</p>
                <p className="text-xs text-kumkum mt-1">Brahmin - Iyer</p>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 py-1.5 bg-kumkum text-white text-xs rounded-lg font-medium hover:bg-kumkum-600 transition-colors">
                    Interest
                  </button>
                  <button className="py-1.5 px-3 border border-gray-200 text-xs rounded-lg hover:bg-gray-50 transition-colors">
                    ★
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New Interests Received */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-bold">New Interests Received</h2>
          <Link href="/interests" className="text-sm text-kumkum font-medium hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
              <div className="w-14 h-14 rounded-xl bg-gray-100 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm">User {i}</h3>
                <p className="text-xs text-muted-foreground">25 yrs • B.Tech • Coimbatore • Gounder</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="px-4 py-1.5 bg-green-600 text-white text-xs rounded-lg font-medium hover:bg-green-700">
                  Accept
                </button>
                <button className="px-4 py-1.5 border border-gray-200 text-xs rounded-lg hover:bg-gray-50">
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Upgrade Banner */}
      <section className="bg-gradient-to-r from-turmeric-dark via-turmeric to-turmeric-light rounded-2xl p-6 flex items-center justify-between shadow-premium">
        <div className="flex items-center gap-4">
          <Crown className="w-10 h-10 text-white" />
          <div>
            <h3 className="text-lg font-display font-bold text-white">Upgrade to Gold</h3>
            <p className="text-sm text-white/80">Unlimited interests, messaging & profile boost</p>
          </div>
        </div>
        <Link
          href="/subscription"
          className="px-6 py-2.5 bg-white text-turmeric-dark rounded-xl font-semibold text-sm hover:bg-white/90 transition-colors shadow-card"
        >
          Upgrade Now
        </Link>
      </section>
    </div>
  );
}
