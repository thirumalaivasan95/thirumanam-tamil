import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-[#1C0A00] text-white/80 pt-16 pb-8 text-sm">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 bg-kumkum rounded-full flex items-center justify-center font-display font-bold">
              T
            </div>
            <span className="font-display text-2xl tracking-tight">
              Thirumanam<span className="text-turmeric">Tamil</span>
            </span>
          </Link>
          <p className="text-white/60 mt-4">
            South India's Most Trusted Tamil Matrimony Platform. Find your perfect match from your own community.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-turmeric transition-colors">About Us</Link></li>
            <li><Link href="/success-stories" className="hover:text-turmeric transition-colors">Success Stories</Link></li>
            <li><Link href="/contact" className="hover:text-turmeric transition-colors">Contact</Link></li>
            <li><Link href="/blog" className="hover:text-turmeric transition-colors">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Communities</h4>
          <ul className="space-y-2">
            <li><Link href="/community/brahmin" className="hover:text-turmeric transition-colors">Brahmin Matrimony</Link></li>
            <li><Link href="/community/mudaliar" className="hover:text-turmeric transition-colors">Mudaliar Matrimony</Link></li>
            <li><Link href="/community/gounder" className="hover:text-turmeric transition-colors">Gounder Matrimony</Link></li>
            <li><Link href="/community/nadar" className="hover:text-turmeric transition-colors">Nadar Matrimony</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Legal</h4>
          <ul className="space-y-2">
            <li><Link href="/privacy" className="hover:text-turmeric transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-turmeric transition-colors">Terms of Service</Link></li>
            <li><Link href="/refund" className="hover:text-turmeric transition-colors">Refund Policy</Link></li>
            <li><Link href="/sitemap" className="hover:text-turmeric transition-colors">Sitemap</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© 2026 ThirumanamTamil. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <span className="text-kumkum">❤️</span> in Tamil Nadu, India
        </p>
        <div className="flex items-center gap-2">
          <span>Language:</span>
          <button className="text-turmeric font-medium">English</button>
          <span>|</span>
          <button className="hover:text-turmeric transition-colors">தமிழ்</button>
        </div>
      </div>
    </footer>
  );
}
