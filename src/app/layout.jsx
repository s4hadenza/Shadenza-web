import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "SHADENZA — Your Talent. Infinite Possibilities.",
    template: "%s | SHADENZA",
  },
  description:
    "SHADENZA connects students with genuine internships, jobs and freelance work from verified organizations — so you can focus on growing your skills, not filtering out noise.",
  keywords: [
    "internships",
    "student internships",
    "remote internships",
    "verified organizations",
    "career platform",
    "SHADENZA",
  ],
  icons: {
    icon: "/images/shadenza-logo.jpg",
  },
  openGraph: {
    title: "SHADENZA — Discover Opportunities. Build Your Future.",
    description:
      "Connect with verified organizations offering genuine internships, jobs, and freelance work.",
    type: "website",
    siteName: "SHADENZA",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-slate-900">
        <Suspense
          fallback={
            <div className="h-[61px] border-b border-slate-200 bg-white" />
          }
        >
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
