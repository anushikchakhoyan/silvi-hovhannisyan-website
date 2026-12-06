"use client";

import { useId, useState } from "react";

interface CollapseProps {
  title: string;
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onToggle?: () => void;
  className?: string;
}

export function Collapse({
  title,
  children,
  open,
  defaultOpen = false,
  onToggle,
  className = "",
}: CollapseProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  const isControlled = typeof open === "boolean";
  const isOpen = isControlled ? open : internalOpen;

  const handleClick = () => {
    if (onToggle) {
      onToggle();
    }
    if (!isControlled) {
      setInternalOpen((prev) => !prev);
    }
  };

  return (
    <div
      className={`rounded-2xl border text-left transition-colors duration-200 ${
        isOpen
          ? "border-[var(--page-accent)] bg-[var(--page-surface)]"
          : "border-[var(--page-border)] bg-[var(--page-background)] hover:border-[var(--page-accent)]/50"
      } ${className}`}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleClick}
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--page-accent)]"
      >
        <span className="font-[family-name:var(--font-sans)] text-sm font-bold leading-snug text-[var(--page-foreground)] sm:text-base">
          {title}
        </span>

        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
            isOpen
              ? "rotate-45 border-[var(--page-accent)] bg-[var(--page-accent)] text-white"
              : "border-[var(--page-border)] bg-[var(--page-surface)] text-[var(--page-accent)]"
          }`}
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M8 3.25v9.5M3.25 8h9.5" />
          </svg>
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-250 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[var(--page-border)]/70 px-5 pt-3.5 pb-5 font-[family-name:var(--font-sans)] text-xs leading-[1.7] text-[var(--page-muted)] sm:px-6 sm:pb-6 sm:text-sm">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}