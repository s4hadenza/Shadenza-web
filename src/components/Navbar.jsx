
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Building2, GraduationCap, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/internships", label: "Internships" },
  { href: "/jobs", label: "Jobs", badge: "Soon" },
  { href: "/freelance", label: "Freelance", badge: "Soon" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#070b16]/85 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/images/shadenza-logo.jpg"
            alt="SHADENZA logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg border border-white/15 object-cover shadow-md shadow-purple-500/20"
          />
          <span className="text-base font-bold tracking-wider text-white group-hover:text-sky-400 transition-colors sm:text-lg">
            SHADENZA
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="rounded-full bg-indigo-500/25 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-300">
                    {link.badge}
                  </span>
                )}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Role Portals */}
        <div className="hidden items-center gap-2.5 border-l border-white/10 pl-4 lg:flex">
          <Link
            href="/student/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 transition-all hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white"
          >
            <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
            <span>Students</span>
          </Link>
          <Link
            href="/organization/login"
            className="btn-gradient-brand group inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-all"
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>Organizations</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-[#070b16]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-sky-500/15 text-sky-300"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="rounded-full bg-indigo-500/25 px-2 py-0.5 text-[10px] font-semibold uppercase text-indigo-300">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <Link
                href="/student/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white"
              >
                <GraduationCap className="h-4 w-4 text-sky-400" />
                Students
              </Link>
              <Link
                href="/organization/login"
                onClick={() => setMobileOpen(false)}
                className="btn-gradient-brand flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
              >
                <Building2 className="h-4 w-4" />
                Organizations
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
