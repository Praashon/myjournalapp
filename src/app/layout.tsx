import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CommandPalette } from '@/components/layout/CommandPalette';
import { SessionProvider } from '@/components/auth/SessionProvider';
import { GoogleSignInGate } from '@/components/auth/GoogleSignInGate';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WritOn | Personal Journal",
  description: "A private, deeply reflective digital journal.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-teal-500/30 font-sans`}
        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}
      >
        <SessionProvider>
          <GoogleSignInGate>
            {children}
          </GoogleSignInGate>
          <CommandPalette />
        </SessionProvider>
      </body>
    </html>
  );
}
