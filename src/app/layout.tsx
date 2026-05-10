import type { Metadata } from "next";
import { Yatra_One, Hind_Madurai, Noto_Sans_Tamil, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

const yatraOne = Yatra_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yatra",
  display: 'swap',
});

const hindMadurai = Hind_Madurai({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-hind",
  display: 'swap',
});

const notoSansTamil = Noto_Sans_Tamil({
  weight: ["400", "500", "600", "700"],
  subsets: ["tamil"],
  variable: "--font-tamil",
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: "%s | ThirumanamTamil — தமிழ் மேட்ரிமோனி",
    default: "ThirumanamTamil — #1 South Indian Tamil Matrimony Site",
  },
  description: "Find your perfect life partner on ThirumanamTamil — South India's most trusted Tamil matrimony platform. Free registration. 50,000+ verified profiles. Brahmin, Mudaliar, Gounder, Nadar, Naidu, Pillai, Vellalar, Chettiar communities.",
  keywords: ["tamil matrimony", "south indian matrimony", "tamil bride", "tamil groom", "thirumanam", "kalyanam"],
  openGraph: {
    type: "website",
    locale: "ta_IN",
    url: "https://thirumanamtamil.com",
    siteName: "ThirumanamTamil",
    images: [{ url: "https://thirumanamtamil.com/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ThirumanamTamil",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${yatraOne.variable} ${hindMadurai.variable} ${notoSansTamil.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-jasmine-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
