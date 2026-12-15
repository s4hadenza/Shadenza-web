
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Building2, GraduationCap, Menu, X } from "lucide-react";
import { AUTH_CHANGE_EVENT, authApi, getCachedSession, getRefreshToken } from "@/lib/api";
import NotificationBell from "@/components/NotificationBell";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/internships", label: "Internships" },
  { href: "/jobs", label: "Jobs", badge: "Soon" },
  { href: "/freelance", label: "Freelance", badge: "Soon" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const syncCached = () => setSession(getCachedSession());
    const initial = getCachedSession();

    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) setSession(initial);
    });

    if (initial?.user || getRefreshToken()) {
      authApi
        .me()
        .then((res) => {
          if (!cancelled && res?.data?.user) {
            setSession(res.data);
          }
        })
        .catch(() => {
          // Session expired or offline — Navbar stays usable
        });
    }

    window.addEventListener(AUTH_CHANGE_EVENT, syncCached);
    return () => {
      cancelled = true;
      window.removeEventListener(AUTH_CHANGE_EVENT, syncCached);
    };
  }, []);

  const userRole = session?.user?.role;
  const studentHref = userRole === "student" ? "/dashboard/student" : "/student/login";
  const orgHref = userRole === "organization" ? "/dashboard/organization" : "/organization/login";
  const showStudentPortal = userRole !== "organization";
  const showOrgPortal = userRole !== "student";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/images/shadenza-logo.jpg"
            alt="SHADENZA logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg border border-slate-200 object-cover shadow-xs"
          />
          <span className="text-base font-bold tracking-wider text-slate-900 group-hover:text-blue-600 transition-colors sm:text-lg">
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
                  active ? "text-blue-600 font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                    {link.badge}
                  </span>
                )}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-blue-600" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Role Portals */}
        <div className="hidden items-center gap-2.5 border-l border-slate-200 pl-4 lg:flex">
          <NotificationBell
            enabled={userRole === "student" || userRole === "organization"}
          />
          {showStudentPortal && (
            <Link
              href={studentHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
              <span>{userRole === "student" ? "Dashboard" : "Students"}</span>
              {userRole === "student" && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              )}
            </Link>
          )}
          {showOrgPortal && (
            <Link
              href={orgHref}
              className="group inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-blue-700"
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>{userRole === "organization" ? "Org Dashboard" : "Organizations"}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <NotificationBell
            enabled={userRole === "student" || userRole === "organization"}
          />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col space-y-1.5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-blue-700">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3">
              {showStudentPortal && (
                <Link
                  href={studentHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <GraduationCap className="h-4 w-4 text-blue-600" />
                  {userRole === "student" ? "Student Dashboard" : "Students"}
                </Link>
              )}
              {showOrgPortal && (
                <Link
                  href={orgHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Building2 className="h-4 w-4" />
                  {userRole === "organization" ? "Org Dashboard" : "Organizations"}
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
