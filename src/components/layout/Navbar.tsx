"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Navbar({ transparent = false }: { transparent?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const bgClass = transparent && !isScrolled ? "bg-transparent text-white" : "bg-white/90 backdrop-blur-md shadow-sm text-foreground";

  return (
    <nav className={cn("fixed top-0 w-full z-50 transition-all duration-300", bgClass)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            {/* Simple logo placeholder */}
            <div className="w-8 h-8 bg-kumkum rounded-full flex items-center justify-center text-white font-display font-bold">
              T
            </div>
            <span className="font-display text-2xl tracking-tight">
              Thirumanam<span className="text-turmeric">Tamil</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="font-medium hover:text-kumkum transition-colors">About</Link>
            <Link href="/search" className="font-medium hover:text-kumkum transition-colors">Search</Link>
            <Link href="/success-stories" className="font-medium hover:text-kumkum transition-colors">Success Stories</Link>
            <div className="flex items-center gap-4">
              <Link href="/login" className="font-medium hover:text-kumkum transition-colors">
                Sign In
              </Link>
              <Link href="/signup" className="px-6 py-2 bg-kumkum text-white rounded-xl font-medium hover:bg-kumkum-600 transition-colors shadow-card">
                Register Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
