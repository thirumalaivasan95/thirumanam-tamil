import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { Bell, Search } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-jasmine-white">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-display text-foreground lg:hidden">
              Thirumanam<span className="text-turmeric">Tamil</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/search"
              className="p-2 rounded-xl hover:bg-gray-50 text-muted-foreground transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>
            <Link
              href="/notifications"
              className="relative p-2 rounded-xl hover:bg-gray-50 text-muted-foreground transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-kumkum rounded-full" />
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8">{children}</main>
      </div>

      <MobileNav />
    </div>
  );
}
