"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NavigationDropdown } from "@/components/navigation/NavigationDropdown";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { companyContent } from "@/content/company";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface HeaderProps {
  navItems: NavItem[];
}

export function Header({ navItems }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-grey-light bg-white-pure/95 py-3 shadow-sm shadow-navy-onyx/5 backdrop-blur-md"
            : "border-b border-white-pure/10 bg-navy-onyx/75 py-4 backdrop-blur-sm"
        )}
      >
        <Container className="flex items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${companyContent.name} — Home`}
            className={cn(
              "inline-flex shrink-0 items-center bg-white-pure transition-all duration-300",
              isScrolled
                ? "px-1 py-0.5"
                : "border border-gold-primary/25 px-3 py-1.5 shadow-sm"
            )}
          >
            <Image
              src={companyContent.logoPath}
              alt={companyContent.name}
              width={160}
              height={52}
              priority
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {navItems.map((item) => {
              if (item.children?.length) {
                return (
                  <NavigationDropdown
                    key={item.label}
                    item={item}
                    isScrolled={isScrolled}
                  />
                );
              }

              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group relative py-2 text-sm font-medium tracking-wide transition-colors",
                    isScrolled
                      ? isActive
                        ? "text-navy-primary"
                        : "text-text-dark/80 hover:text-navy-primary"
                      : isActive
                        ? "text-gold-champagne"
                        : "text-white-pure/90 hover:text-gold-champagne"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-300",
                      isScrolled ? "bg-gold-primary" : "bg-gold-champagne",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact"
              className={cn(
                "ml-2 border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300",
                isScrolled
                  ? "border-navy-primary bg-navy-primary text-white-pure hover:bg-navy-onyx"
                  : "border-gold-champagne/60 bg-gold-primary/15 text-gold-champagne hover:border-gold-champagne hover:bg-gold-primary hover:text-white-pure"
              )}
            >
              Get in Touch
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden",
              isScrolled
                ? "border-navy-primary/20 text-navy-primary hover:border-navy-primary"
                : "border-gold-champagne/35 text-white-pure hover:border-gold-champagne"
            )}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={handleCloseMobile}
        navItems={navItems}
      />
    </>
  );
}
