"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";

export default function SearchableFilter({
  label,
  value,
  options,
  onChange,
  placeholder = "Search...",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 0);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const toggleOpen = () => {
    setOpen((prev) => {
      if (!prev) setQuery("");
      return !prev;
    });
  };

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query]);

  const isFiltered = value !== "All";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
          open || isFiltered
            ? "border-sky-400/60 bg-[#050811] text-white"
            : "border-white/10 bg-[#050811] text-slate-200 hover:border-white/25"
        }`}
      >
        <span className="truncate">
          <span className="mr-1.5 text-xs text-slate-400">{label}:</span>
          <span className="font-medium text-white">{value}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180 text-sky-400" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-2 min-w-[210px] overflow-hidden rounded-xl border border-white/15 bg-[#0b1120] shadow-[0_16px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          {/* Search Bar inside dropdown */}
          <div className="border-b border-white/10 p-2">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-lg border border-white/10 bg-[#050811] py-1.5 pl-8 pr-7 text-xs text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter search"
                  className="absolute right-2 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Clean Options List */}
          <ul className="max-h-56 overflow-y-auto p-1.5">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-center text-xs text-slate-500">
                No match found
              </li>
            ) : (
              filteredOptions.map((opt) => {
                const selected = opt === value;
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(opt);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                        selected
                          ? "bg-sky-500/20 font-semibold text-sky-300"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="truncate">{opt}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
