"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home, Search, Heart, MessageCircle, User, Settings,
  Star, Bell, BookmarkCheck, Shield, LogOut, Menu, X, ChevronRight,
} from "lucide-react";
import { signOut } from "next-auth/react";

const sidebarLinks = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Matches", href: "/matches", icon: Heart },
  { label: "Search", href: "/search", icon: Search },
  { label: "Interests", href: "/interests", icon: Star },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Shortlist", href: "/shortlist", icon: BookmarkCheck },
  { label: "Horoscope", href: "/horoscope", icon: Star },
  { label: "Subscription", href: "/subscription", icon: Shield },
  { label: "My Profile", href: "/profile/edit", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col bg-white border-r border-gray-100 h-screen sticky top-0 transition-all duration-300",
        collapsed ? "w-20" : "w-[280px]"
      )}
    >
      {/* Logo */}
      <div className="p-5 border-b border-gray-100 flex items-center justify-between">
        {!collapsed && (
          <Link href="/dashboard" className="font-display text-xl">
            Thirumanam<span className="text-turmeric">Tamil</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-50 text-muted-foreground"
        >
          <ChevronRight className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      {/* Profile Mini-Card */}
      {!collapsed && (
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-kumkum/10 flex items-center justify-center text-kumkum font-display">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">User Name</p>
              <p className="text-xs text-muted-foreground font-mono">TN-BR-2026-000001</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted-foreground">Profile</span>
              <span className="text-kumkum font-medium">45%</span>
            </div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full">
              <div className="bg-kumkum h-full rounded-full" style={{ width: "45%" }} />
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href || pathname?.startsWith(link.href + "/");
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-kumkum/10 text-kumkum"
                  : "text-muted-foreground hover:bg-gray-50 hover:text-foreground"
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
