import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/shadenza-logo.jpg"
                alt="SHADENZA logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg border border-slate-200 object-cover"
              />
              <span className="text-base font-bold tracking-wider text-slate-900">
                SHADENZA
              </span>
            </Link>
            <p className="mt-3 text-sm font-medium text-blue-600">
              Your Talent. Infinite Possibilities.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              A career-tech platform connecting students with genuine
              internships, jobs and freelance work.
            </p>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/internships" className="hover:text-blue-600 transition-colors">
                  Internships
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-blue-600 transition-colors">
                  Jobs
                </Link>
              </li>
              <li>
                <Link href="/freelance" className="hover:text-blue-600 transition-colors">
                  Freelance
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-blue-600 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* GET STARTED */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Get Started
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/student-registration"
                  className="hover:text-blue-600 transition-colors"
                >
                  Student Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/organizations"
                  className="hover:text-blue-600 transition-colors"
                >
                  Organization Registration
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-blue-600 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:s4hadenza@gmail.com"
                  className="hover:text-blue-600 transition-colors"
                >
                  s4hadenza@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/s4hadenza/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors"
                >
                  Instagram (@s4hadenza)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 SHADENZA. All rights reserved.</p>
          <p>Your Talent. Infinite Possibilities.</p>
        </div>
      </div>
    </footer>
  );
}
