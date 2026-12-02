"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const t = useTranslations("Navigation");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScrollToBottom = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const footerEl = document.getElementById("footer");
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: "smooth", block: "end" });
      return;
    }

    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--page-border)] bg-[var(--page-background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[var(--header-height)] max-w-[var(--container-width)] items-center justify-between px-[var(--page-gutter)] md:grid md:grid-cols-3">
          {/* Desktop Ձախ նավիգացիա */}
          <nav
            aria-label="Primary Left"
            className="hidden items-center justify-start gap-7 md:flex lg:gap-9"
          >
            <Link
              href="#about"
              className="text-[var(--text-nav)] font-medium tracking-[0.18em] uppercase text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
            >
              {t("about")}
            </Link>
            <Link
              href="#canvas-sizes"
              className="text-[var(--text-nav)] font-medium tracking-[0.18em] uppercase text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
            >
              {t("canvasSizes")}
            </Link>
          </nav>

          {/* Բջջային ձախ տարածք՝ հավասարակշռված կենտրոնի համար */}
          <div className="flex w-10 items-center justify-start md:hidden">
            <span aria-hidden="true" className="block w-10" />
          </div>

          {/* Կենտրոնական լոգո՝ սեղմելիս սահուն իջնում է ներքև */}
          <div className="flex justify-center">
            <Link
              href="#footer"
              onClick={handleScrollToBottom}
              aria-label={t("scrollToBottom")}
              className="inline-flex items-center justify-center rounded-full focus:outline-none"
            >
              <Logo />
            </Link>
          </div>

          {/* Desktop Աջ նավիգացիա */}
          <nav
            aria-label="Primary Right"
            className="hidden items-center justify-end gap-7 md:flex lg:gap-9"
          >
            <Link
              href="#feedbacks"
              className="text-[var(--text-nav)] font-medium tracking-[0.18em] uppercase text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
            >
              {t("feedbacks")}
            </Link>
            <Link
              href="#contact"
              className="text-[var(--text-nav)] font-medium tracking-[0.18em] uppercase text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
            >
              {t("contact")}
            </Link>
          </nav>

          {/* Բջջային մենյուի կոճակ */}
          <div className="flex w-10 items-center justify-end md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)]"
            >
              <span className="sr-only">
                {isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
              </span>
              <span className="flex flex-col items-center justify-center gap-1.5">
                <span
                  className={`block h-0.5 w-4 bg-current transition-transform duration-200 ${
                    isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-current transition-opacity duration-200 ${
                    isMobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-current transition-transform duration-200 ${
                    isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}