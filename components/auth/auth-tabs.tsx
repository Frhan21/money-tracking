"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "cn";

const tabs = [
  { href: "/login", label: "Masuk", transition: "auth-back" },
  { href: "/register", label: "Daftar", transition: "auth-forward" },
];

export function AuthTabs() {
  return (
    <Suspense fallback={<Tabs />}>
      <TabsWithCallback />
    </Suspense>
  );
}

// Tujuan setelah login ikut terbawa saat pindah tab.
function TabsWithCallback() {
  const callbackUrl = useSearchParams().get("callbackUrl");
  return <Tabs query={callbackUrl ? { callbackUrl } : undefined} />;
}

function Tabs({ query }: { query?: { callbackUrl: string } }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Masuk atau daftar" className="relative grid grid-cols-2 rounded-lg border-2 bg-muted">
      <span
        aria-hidden
        className={cn(
          "absolute -inset-y-0.5 -left-0.5 w-[calc(50%+2px)] rounded-lg border-2 bg-primary shadow-brutal-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          pathname === "/register" && "translate-x-full"
        )}
      />
      {tabs.map(({ href, label, transition }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={{ pathname: href, query }}
            transitionTypes={[transition]}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-11 items-center justify-center rounded-lg text-sm font-bold outline-hidden transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
