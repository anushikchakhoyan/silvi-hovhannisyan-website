"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  FaEnvelope,
  FaInstagram,
  FaPhone,
  FaTelegram,
  FaViber,
  FaWhatsapp,
} from "react-icons/fa6";

import {
  CONTACT_DATA,
  getContactLinks,
  type SocialChannel,
} from "@/data/contact";

export function Contact() {
  const t = useTranslations("Contact");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const links = getContactLinks(CONTACT_DATA);

  const channels: SocialChannel[] = [
    ...(links.instagramHref
      ? [
          {
            key: "instagram",
            label: t("instagramLabel"),
            href: links.instagramHref,
            external: true,
            icon: <FaInstagram className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(links.whatsappHref
      ? [
          {
            key: "whatsapp",
            label: t("whatsappLabel"),
            href: links.whatsappHref,
            external: true,
            icon: <FaWhatsapp className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(links.viberHref
      ? [
          {
            key: "viber",
            label: t("viberLabel"),
            href: links.viberHref,
            external: true,
            icon: <FaViber className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(links.telegramHref
      ? [
          {
            key: "telegram",
            label: t("telegramLabel"),
            href: links.telegramHref,
            external: true,
            icon: <FaTelegram className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
  ];

  const handleCopy = async (key: string, value?: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard errors in restricted environments
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] space-y-8">
        <div>
          <span className="mb-2 block font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[0.16em] uppercase text-[var(--page-accent)]">
            {t("eyebrow")}
          </span>

          <h2
            id="contact-heading"
            className="font-[family-name:var(--font-sans)] text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold leading-[1.15] text-[var(--page-foreground)]"
          >
            {t("titleStart")}{" "}
            <span className="font-[family-name:var(--font-italic)] text-[var(--page-accent)]">
              {t("titleItalic")}
            </span>
          </h2>

          <p className="mt-3 max-w-[56ch] text-sm leading-[1.7] text-[var(--page-muted)]">
            {t("description")}
          </p>

          <p className="mt-2 max-w-[56ch] text-xs leading-[1.6] text-[var(--page-muted)]">
            {t("orderNote")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CONTACT_DATA.phone && links.phoneHref && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface)] p-4">
              <a
                href={links.phoneHref}
                className="flex items-center gap-3 text-sm font-semibold text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
              >
                <FaPhone
                  className="h-4 w-4 shrink-0 text-[var(--page-accent)]"
                  aria-hidden="true"
                />
                <span>{CONTACT_DATA.phone}</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy("phone", CONTACT_DATA.phone)}
                className="shrink-0 cursor-pointer rounded-lg border border-[var(--page-border)] bg-[var(--page-background)] px-3 py-1.5 text-xs font-semibold text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)]"
              >
                {copiedKey === "phone" ? t("copiedLabel") : t("copyLabel")}
              </button>
            </div>
          )}

          {CONTACT_DATA.email && links.emailHref && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface)] p-4">
              <a
                href={links.emailHref}
                className="flex items-center gap-3 text-sm font-semibold text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
              >
                <FaEnvelope
                  className="h-4 w-4 shrink-0 text-[var(--page-accent)]"
                  aria-hidden="true"
                />
                <span className="break-all">{CONTACT_DATA.email}</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy("email", CONTACT_DATA.email)}
                className="shrink-0 cursor-pointer rounded-lg border border-[var(--page-border)] bg-[var(--page-background)] px-3 py-1.5 text-xs font-semibold text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)]"
              >
                {copiedKey === "email" ? t("copiedLabel") : t("copyLabel")}
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {channels.map((channel) => (
            <a
              key={channel.key}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] sm:text-sm"
            >
              {channel.icon}
              <span>{channel.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}