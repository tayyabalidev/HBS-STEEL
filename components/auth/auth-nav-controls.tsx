"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogIn, LogOut, Settings, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";

export function AuthNavControls({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const { user, isReady, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!isReady) {
    return (
      <div
        className="inline-flex h-[42px] min-w-[96px] animate-pulse items-center rounded-md border border-white/20 bg-white/5 px-3"
        aria-hidden
      />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        onClick={onNavigate}
        className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-3 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
      >
        <LogIn className="h-4 w-4 text-accent-500" />
        Login
      </Link>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-3 py-2 text-[13px] font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="grid h-6 w-6 place-items-center rounded-md bg-accent-500/15">
          <UserRound className="h-3.5 w-3.5 text-accent-500" />
        </span>
        <span className="max-w-[110px] truncate">{user.name || "Account"}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-white/55 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-white/15 bg-navy-900/95 py-1 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        >
          <div className="border-b border-white/10 px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-white">{user.name || "Account"}</p>
            <p className="truncate text-xs text-white/55">{user.email}</p>
          </div>
          <Link
            href="/account/settings"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="flex items-center gap-2 px-3 py-2.5 text-sm text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Settings className="h-4 w-4 text-accent-500" />
            Settings
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              logout();
              setOpen(false);
              onNavigate?.();
              router.push("/login");
            }}
            className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4 text-accent-500" />
            Logout
          </button>
        </div>
      ) : null}
    </div>
  );
}
