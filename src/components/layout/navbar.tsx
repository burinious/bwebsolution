"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Products", "/products"],
  ["Case Studies", "/case-studies"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="B Web Solutions home">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-950 text-emerald-300 shadow-lg shadow-emerald-950/10">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">B Web Solutions</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navItems.slice(1, -1).map(([label, href]) => {
            const active = pathname === href;
            return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative text-sm font-medium transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-primary after:transition-transform",
                active ? "text-foreground after:scale-x-100" : "text-muted-foreground after:scale-x-0 hover:text-foreground hover:after:scale-x-100",
              )}
            >
              {label}
            </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="ghost">
            <Link href="/products">View Our Solutions</Link>
          </Button>
          <Button asChild>
            <Link href="/book">Book a Strategy Session</Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>B Web Solutions</SheetTitle>
            </SheetHeader>
            <nav className="grid gap-3" aria-label="Mobile navigation">
              {navItems.map(([label, href]) => (
                <SheetClose asChild key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground",
                      pathname === href ? "bg-emerald-50 text-primary" : "text-muted-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <Button asChild className="mt-6 w-full">
              <Link href="/book">Book a Strategy Session</Link>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
