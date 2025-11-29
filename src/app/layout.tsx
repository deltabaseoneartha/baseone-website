import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BASEONE - Healthy Drinking Water | PT. DELTA BASEONE ARTHA",
  description: "Premium air demineral dengan TDS rendah. Bukan air minum biasa - Air murni teknologi Reverse Osmosis untuk kesehatan optimal.",
  keywords: ["BASEONE", "Air Demineral", "TDS Rendah", "Healthy Drinking Water", "PT. DELTA BASEONE ARTHA", "Air Minum Murni", "Reverse Osmosis"],
  authors: [{ name: "PT. DELTA BASEONE ARTHA" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "BASEONE - Healthy Drinking Water",
    description: "Premium air demineral dengan TDS rendah. Bukan air minum biasa - Air murni teknologi Reverse Osmosis untuk kesehatan optimal.",
    url: "https://baseone.com",
    siteName: "BASEONE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BASEONE - Healthy Drinking Water",
    description: "Premium air demineral dengan TDS rendah. Bukan air minum biasa - Air murni teknologi Reverse Osmosis untuk kesehatan optimal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
