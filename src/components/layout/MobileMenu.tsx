// src/components/layout/MobileMenu.tsx
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const t = useTranslations("Navigation");

  const menuLinks = [
    {
      href: "#about",
      label: t("about"),
      hint: t("aboutHint"),
    },
    {
      href: "#canvas-sizes",
      label: t("canvasSizes"),
      hint: t("canvasSizesHint"),
    },
    {
      href: "#feedbacks",
      label: t("feedbacks"),
      hint: t("feedbacksHint"),
    },
    {
      href: "#contact",
      label: t("contact"),
      hint: t("contactHint"),
    },
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 backdrop-blur-[2px] sm:items-center md:hidden"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-[var(--page-border)] bg-[var(--page-background)] p-5 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--page-border)] pb-4">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--page-accent)]">
                {t("drawerTitle")}
              </p>
              <p className="text-xs text-[var(--page-muted)]">
                {t("drawerSubtitle")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeMenu")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] text-sm font-bold text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)]"
          >
            ✕
          </button>
        </div>

        <nav aria-label="Mobile Drawer Navigation" className="mt-4 flex flex-col gap-2">
          {menuLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex items-center justify-between rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface)] px-4 py-3.5 transition-colors hover:border-[var(--page-accent)] hover:bg-[var(--page-accent-soft)]"
            >
              <div>
                <span className="block text-sm font-bold tracking-[0.06em] uppercase text-[var(--page-foreground)]">
                  {item.label}
                </span>
                <span className="block text-xs text-[var(--page-muted)]">
                  {item.hint}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="text-sm font-bold text-[var(--page-accent)]"
              >
                →
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}