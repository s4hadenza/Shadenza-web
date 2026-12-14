"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";

export default function SearchableFilter({
  label,
  value,
  options,
  onChange,
  placeholder = "Search...",
  multiple = false,
  allowCustom = false,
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

  const selectedArray = useMemo(
    () => (multiple ? (Array.isArray(value) ? value : []) : []),
    [multiple, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const baseOptions = multiple
      ? options.filter((opt) => opt !== "All")
      : options;
    if (!q) return baseOptions;
    return baseOptions.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query, multiple]);

  const trimmedQuery = query.trim();
  const canAddCustom =
    multiple &&
    allowCustom &&
    trimmedQuery.length > 0 &&
    !options.some((opt) => opt.toLowerCase() === trimmedQuery.toLowerCase()) &&
    !selectedArray.some((item) => item.toLowerCase() === trimmedQuery.toLowerCase());

  const handleToggleMulti = (opt) => {
    const exists = selectedArray.some(
      (item) => item.toLowerCase() === opt.toLowerCase()
    );
    if (exists) {
      onChange(
        selectedArray.filter((item) => item.toLowerCase() !== opt.toLowerCase())
      );
    } else {
      onChange([...selectedArray, opt]);
    }
  };

  const handleAddCustom = () => {
    if (!trimmedQuery) return;
    const matchedExisting = options.find(
      (opt) => opt !== "All" && opt.toLowerCase() === trimmedQuery.toLowerCase()
    );
    const targetValue = matchedExisting || trimmedQuery;
    const alreadySelected = selectedArray.some(
      (item) => item.toLowerCase() === targetValue.toLowerCase()
    );
    if (!alreadySelected) {
      onChange([...selectedArray, targetValue]);
    }
    setQuery("");
  };

  const isFiltered = multiple ? selectedArray.length > 0 : value !== "All";

  const displayLabel = multiple
    ? selectedArray.length === 0
      ? "All"
      : selectedArray.length === 1
      ? selectedArray[0]
      : `${selectedArray.length} selected`
    : value;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
          open || isFiltered
            ? "border-blue-500 bg-blue-50/50 text-slate-900"
            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
        }`}
      >
        <span className="truncate">
          <span className="mr-1.5 text-xs text-slate-500">{label}:</span>
          <span className="font-semibold text-slate-900">{displayLabel}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180 text-blue-600" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-2 min-w-[220px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          {/* Search / Custom Input Bar inside dropdown */}
          <div className="border-b border-slate-200 p-2">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && multiple && allowCustom && trimmedQuery) {
                    e.preventDefault();
                    handleAddCustom();
                  }
                }}
                placeholder={placeholder}
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-1.5 pl-8 pr-7 text-sm sm:text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter search"
                  className="absolute right-2 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Add Custom Option when typing */}
          {canAddCustom && (
            <div className="border-b border-slate-100 p-1.5">
              <button
                type="button"
                onClick={handleAddCustom}
                className="flex w-full items-center justify-between rounded-lg bg-blue-50 px-3 py-2 text-left text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                <span className="truncate">+ Add &ldquo;{trimmedQuery}&rdquo;</span>
                <span className="text-[10px] font-medium text-blue-600">Enter</span>
              </button>
            </div>
          )}

          {/* Clean Options List */}
          <ul className="max-h-56 overflow-y-auto p-1.5">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-center text-xs text-slate-500">
                {allowCustom
                  ? "Type a skill above and press Enter to add"
                  : "No match found"}
              </li>
            ) : (
              filteredOptions.map((opt) => {
                const selected = multiple
                  ? selectedArray.some(
                      (item) => item.toLowerCase() === opt.toLowerCase()
                    )
                  : opt === value;
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      onClick={() => {
                        if (multiple) {
                          handleToggleMulti(opt);
                        } else {
                          onChange(opt);
                          setOpen(false);
                        }
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                        selected
                          ? "bg-blue-50 font-semibold text-blue-700"
                          : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <span className="truncate">{opt}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>

          {multiple && (
            <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC] px-3 py-2">
              <button
                type="button"
                onClick={() => onChange([])}
                disabled={selectedArray.length === 0}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 disabled:opacity-40"
              >
                Clear ({selectedArray.length})
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
