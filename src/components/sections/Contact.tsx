"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FaInstagram, FaTelegram, FaViber, FaWhatsapp } from "react-icons/fa6";

import { CONTACT_DATA } from "@/data/contact";

type CopyKey = "phone" | "email";

interface SocialChannel {
  key: string;
  label: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
}

const ICON_CLASS = "h-4 w-4 sm:h-[18px] sm:w-[18px]";
const SOCIAL_LINK_CLASS =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white text-[var(--page-accent)] transition-colors hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-10 sm:w-10";

function toInternationalDigits(raw?: string): string {
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 9) {
    return `374${digits.slice(1)}`;
  }
  return digits;
}

export function Contact() {
  const t = useTranslations("Contact");
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const {
    phone,
    whatsappPhone,
    viberPhone,
    telegramUsername,
    email,
    instagramUrl,
  } = CONTACT_DATA;

  const cleanWa = toInternationalDigits(whatsappPhone);
  const cleanViber = toInternationalDigits(viberPhone);
  const telegramDigits = toInternationalDigits(telegramUsername || phone);
  const telegramHref = telegramDigits
    ? `https://t.me/+${telegramDigits}`
    : undefined;

  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "#";

  const socialChannels: SocialChannel[] = [
    ...(cleanWa
      ? [
          {
            key: "whatsapp",
            label: t("whatsappLabel"),
            href: `https://wa.me/${cleanWa}`,
            external: true,
            icon: <FaWhatsapp className={ICON_CLASS} />,
          },
        ]
      : []),
    ...(telegramHref
      ? [
          {
            key: "telegram",
            label: t("telegramLabel"),
            href: telegramHref,
            external: true,
            icon: <FaTelegram className={ICON_CLASS} />,
          },
        ]
      : []),
    ...(instagramUrl
      ? [
          {
            key: "instagram",
            label: t("instagramLabel"),
            href: instagramUrl,
            external: true,
            icon: <FaInstagram className={ICON_CLASS} />,
          },
        ]
      : []),
    ...(cleanViber
      ? [
          {
            key: "viber",
            label: t("viberLabel"),
            href: `viber://chat?number=%2B${cleanViber}`,
            external: false,
            icon: <FaViber className={ICON_CLASS} />,
          },
        ]
      : []),
  ];

  const handleCopy = async (key: CopyKey, value?: string) => {
    if (!value || !navigator?.clipboard) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
        timeoutRef.current = null;
      }, 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] rounded-3xl bg-[var(--page-accent)] px-6 py-10 text-white shadow-sm sm:rounded-[32px] sm:px-10 sm:py-14 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Ձախ մաս՝ վերնագիր, նկարագրություն և սոցիալական իկոնկաներ */}
          <div className="lg:col-span-6">
            <span className="mb-3 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-white/85">
              {t("eyebrow")}
            </span>

            <h2
              id="contact-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white"
            >
              {t("titleStart")}{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.55rem,5.4vw,4.2rem)] font-bold text-white">
                {t("titleItalic")}
              </span>
            </h2>

            <p className="mt-5 max-w-[52ch] font-[family-name:var(--font-sans)] text-sm leading-[1.7] text-white/95 sm:text-[var(--text-body)]">
              {t("description")}
            </p>

            <p className="mt-2.5 max-w-[52ch] font-[family-name:var(--font-sans)] text-xs leading-[1.6] text-white/85 sm:text-sm">
              {t("orderNote")}
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socialChannels.map((channel) => (
                <div key={channel.key} className="group relative inline-flex">
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={channel.label}
                    className={SOCIAL_LINK_CLASS}
                  >
                    {channel.icon}
                  </a>

                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-[var(--page-foreground)] px-2.5 py-1 font-[family-name:var(--font-sans)] text-[11px] font-semibold text-white opacity-0 shadow-md transition-all duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-within:-translate-y-0.5 group-focus-within:opacity-100"
                  >
                    {channel.label}
                    <span
                      aria-hidden="true"
                      className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[var(--page-foreground)]"
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Աջ մաս՝ կոմպակտ ՀԱՍՑԵ / ԿՈՆՏԱԿՏՆԵՐ / ԷԼ․ ՓՈՍՏ */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/25 bg-[var(--page-background)] p-5 text-[var(--page-foreground)] shadow-xs sm:p-7">
              <div>
                <p className="font-[family-name:var(--font-sans)] text-xs font-bold tracking-[0.22em] uppercase text-[var(--page-accent)]">
                  {t("addressTitle")}
                </p>
                <p className="mt-2 font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--page-foreground)] sm:text-base">
                  {t("addressCity")}
                </p>
                <p className="mt-1 font-[family-name:var(--font-sans)] text-xs text-[var(--page-muted)] sm:text-sm">
                  {t("addressShippingNote")}
                </p>
              </div>

              <hr className="my-5 border-[var(--page-border)]" />

              <div>
                <p className="font-[family-name:var(--font-sans)] text-xs font-bold tracking-[0.22em] uppercase text-[var(--page-accent)]">
                  {t("contactsTitle")}
                </p>

                <div className="mt-2.5 flex items-baseline justify-between gap-3">
                  <a
                    href={telHref}
                    className="font-[family-name:var(--font-sans)] text-base font-bold tracking-[-0.01em] text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)] sm:text-lg"
                  >
                    {phone}
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("phone", phone)}
                    className="text-[11px] font-semibold text-[var(--page-accent)] transition-opacity hover:opacity-75"
                  >
                    {copiedKey === "phone" ? t("copiedLabel") : t("copyLabel")}
                  </button>
                </div>
              </div>

              <hr className="my-5 border-[var(--page-border)]" />

              <div>
                <p className="font-[family-name:var(--font-sans)] text-xs font-bold tracking-[0.22em] uppercase text-[var(--page-accent)]">
                  {t("emailTitle")}
                </p>

                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <a
                    href={`mailto:${email}`}
                    className="break-all font-[family-name:var(--font-sans)] text-sm font-bold text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)] sm:text-base"
                  >
                    {email}
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("email", email)}
                    className="shrink-0 text-[11px] font-semibold text-[var(--page-accent)] transition-opacity hover:opacity-75"
                  >
                    {copiedKey === "email" ? t("copiedLabel") : t("copyLabel")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}