"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Reports", href: "/" },
  { label: "Create", href: "/create-report" },
  { label: "Login", href: "/login" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-zinc-200 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900 text-sm font-semibold text-white">
            MV
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
              My Car Value
            </p>
            <p className="text-base font-semibold text-zinc-900">Dashboard</p>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 ${
                pathname === item.href
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 text-zinc-700 hover:border-zinc-900 hover:text-zinc-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
