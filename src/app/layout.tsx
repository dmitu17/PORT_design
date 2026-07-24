import type { Metadata } from "next";
import "./globals.css";
import SmoothScroller from "@/components/SmoothScroller";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mitu Das - Portfolio",
  description: "I am a communication designer with 3 years of experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <SmoothScroller>
          <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <Link href="/" className="text-xl font-bold tracking-tight">
                Mitu Das
              </Link>
              <nav className="flex items-center gap-6 text-sm font-medium">
                <Link href="/branding" className="hover:text-blue-500 transition-colors">Branding</Link>
                <Link href="/marketing" className="hover:text-blue-500 transition-colors">Marketing</Link>
                <Link href="/work" className="hover:text-blue-500 transition-colors">UI / UX</Link>
                <Link href="/editorial-magazine" className="hover:text-blue-500 transition-colors">Editorial</Link>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="py-8 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Mitu Das. All rights reserved.
          </footer>
        </SmoothScroller>
      </body>
    </html>
  );
}
