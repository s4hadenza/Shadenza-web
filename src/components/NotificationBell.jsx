"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { formatDeadlineLabel, notificationApi } from "@/lib/api";

export default function NotificationBell({ enabled = false }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    notificationApi
      .unreadCount()
      .then((res) => {
        if (!cancelled) {
          setUnreadCount(Number(res?.data?.unreadCount || 0));
        }
      })
      .catch(() => {
        // Non-blocking notification count
      });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const loadList = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    try {
      const res = await notificationApi.list({ page: 1, limit: 15 });
      setItems(Array.isArray(res?.data?.notifications) ? res.data.notifications : []);
      setUnreadCount(Number(res?.data?.unreadCount || 0));
    } catch {
      // Keep UI usable even if notifications temporarily fail
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  if (!enabled) return null;

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      loadList();
    }
  };

  const handleMarkRead = async (id) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    setUnreadCount((prev) => Math.max(0, prev - 1));
    try {
      await notificationApi.markAsRead(id);
    } catch {
      loadList();
    }
  };

  const handleMarkAllRead = async () => {
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    try {
      await notificationApi.markAllAsRead();
    } catch {
      loadList();
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Notifications"
        aria-expanded={open}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Notifications
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700"
              >
                <CheckCheck className="h-3.5 w-3.5" /> Mark all read
              </button>
            )}
          </div>

          <div className="mt-2 max-h-72 space-y-1.5 overflow-y-auto">
            {loading ? (
              <p className="py-6 text-center text-xs text-slate-500">Loading updates...</p>
            ) : items.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No notifications yet.
              </p>
            ) : (
              items.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    if (!n.isRead) handleMarkRead(n.id);
                  }}
                  className={`w-full rounded-xl border p-2.5 text-left transition-colors ${
                    n.isRead
                      ? "border-slate-100 bg-white text-slate-600"
                      : "border-blue-100 bg-blue-50/60 text-slate-900 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold">{n.title}</p>
                    {!n.isRead && (
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {n.message}
                  </p>
                  {n.createdAt && (
                    <p className="mt-1 text-[10px] text-slate-400">
                      {formatDeadlineLabel(n.createdAt)}
                    </p>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
