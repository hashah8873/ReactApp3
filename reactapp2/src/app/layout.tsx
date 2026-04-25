import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hiba Portfolio",
  description: "My Next.js Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        
        {/* 🔗 Navigation Menu */}
        <nav className="bg-gray-900 text-white p-4 flex gap-6 justify-center">
  <Link href="/" className="hover:text-yellow-400">Home</Link>
  <Link href="/about" className="hover:text-yellow-400">About</Link>
  <Link href="/projects" className="hover:text-yellow-400">Projects</Link>
  <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
</nav>

        {/* 📄 Page Content */}
        <main className="p-6">
          {children}
        </main>

      </body>
    </html>
  );
}