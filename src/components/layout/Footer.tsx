// src/components/layout/Footer.tsx
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";

type FooterProps = {
  instagramHandle?: string;
  telegramUsername?: string;
  whatsappPhone?: string;
  whatsappPrefillText?: string;
};

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3-.6.6-.6 1-.6h.5c.2 0 .4.1.5.3l.7 1.7c.1.2.1.5 0 .7l-.4.6c-.1.2-.1.4 0 .6.3.6.8 1.2 1.4 1.7.6.5 1.2.9 1.8 1.1.2.1.4 0 .6-.1l.6-.5c.2-.1.4-.2.7-.1l1.6.7c.2.1.3.3.3.5v.5c0 .4-.1.7-.6 1-.5.3-1.2.4-2.1.1-1-.3-2.3-1-3.6-2.2-1.3-1.2-2.1-2.5-2.5-3.5-.3-.9-.2-1.6.1-2.1Z" />
    </svg>
  );
}

export default function Footer({
  instagramHandle = "ktav.studio",
  telegramUsername = "ktav_printing",
  whatsappPhone = "37400000000",
  whatsappPrefillText = "Hello Ktav, I would like to ask about canvas sizes and custom prints.",
}: FooterProps) {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navigation");
  const year = new Date().getFullYear();

  const cleanIg = instagramHandle.replace(/^@/, "");
  const instagramUrl = `https://instagram.com/${cleanIg}`;

  const cleanTg = telegramUsername.replace(/^@/, "");
  const telegramUrl = `https://t.me/${cleanTg}`;

  const cleanPhone = whatsappPhone.replace(/[^\d]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    whatsappPrefillText
  )}`;

  const navLinks = [
    { href: "#about", label: tNav("about") },
    { href: "#canvas-sizes", label: tNav("canvasSizes") },
    { href: "#feedbacks", label: tNav("feedbacks") },
    { href: "#contact", label: tNav("contact") },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: instagramUrl,
      icon: <InstagramIcon />,
    },
    {
      name: "Telegram",
      href: telegramUrl,
      icon: <TelegramIcon />,
    },
    {
      name: "WhatsApp",
      href: whatsappUrl,
      icon: <WhatsAppIcon />,
    },
  ];

  return (
    <footer
      id="footer"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] px-[var(--page-gutter)] pt-14 pb-10 text-[var(--page-foreground)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:items-start">
          {/* Բրենդային բլոկ */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3">
              <Logo />
              <span className="font-[family-name:var(--font-sans)] text-xs font-bold tracking-[0.18em] uppercase text-[var(--page-accent)]">
                Ktav Studio
              </span>
            </div>

            <p className="mt-4 font-[family-name:var(--font-sans)] text-xl font-bold leading-snug tracking-[-0.02em] text-[var(--page-foreground)] sm:text-2xl">
              Prints that stay{" "}
              <span className="font-[family-name:var(--font-italic)] text-[1.45em] font-bold text-[var(--page-accent)]">
                close
              </span>{" "}
              to home.
            </p>

            <p className="mt-2.5 max-w-[42ch] font-[family-name:var(--font-sans)] text-xs leading-[1.65] text-[var(--page-muted)] sm:text-sm">
              {t("tagline")}
            </p>
          </div>

          {/* Արագ նավիգացիա */}
          <div className="md:col-span-3">
            <p className="font-[family-name:var(--font-sans)] text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--page-muted)]">
              {t("exploreTitle")}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[0.12em] uppercase text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)] sm:text-[13px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Սոցիալական հղումներ՝ SVG իկոնկաներով */}
          <div className="md:col-span-4 md:flex md:flex-col md:items-end">
            <div className="w-full md:max-w-[300px]">
              <p className="font-[family-name:var(--font-sans)] text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--page-muted)]">
                {t("connectTitle")}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="group inline-flex items-center gap-2 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-3.5 py-2 font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--page-accent)] hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)]"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--page-accent)] text-white transition-colors group-hover:bg-[var(--page-accent-hover)]">
                      {social.icon}
                    </span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ստորին տող՝ copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--page-border)] pt-6 text-center text-xs text-[var(--page-muted)] sm:flex-row sm:text-left">
          <p>{t("copyright", { year })}</p>
          <p className="font-medium text-[var(--page-foreground)]/75">
            {t("craftedNote")}
          </p>
        </div>
      </div>
    </footer>
  );
}