import { FaInstagram, FaTelegram, FaViber, FaWhatsapp } from "react-icons/fa6";
import { CONTACT_DATA } from "@/data/contact";

interface SocialLinksProps {
  variant?: "pill" | "circle";
  showTooltips?: boolean;
  className?: string;
}

interface SocialItem {
  key: string;
  label: string;
  href: string | undefined;
  external: boolean;
  icon: React.ReactNode;
}

const ICON_CLASS = "h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4";

export function SocialLinks({
  variant = "pill",
  showTooltips = false,
  className = "",
}: SocialLinksProps) {
  const { whatsappPhone, viberPhone, telegramUsername, instagramUrl } =
    CONTACT_DATA;

  const cleanWa = whatsappPhone?.replace(/\D/g, "") ?? "";
  const cleanTg = telegramUsername?.replace(/^@/, "") ?? "";
  const cleanViber = viberPhone?.replace(/\D/g, "") ?? "";

  const items: SocialItem[] = [
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${cleanWa}`,
      external: true,
      icon: <FaWhatsapp className={ICON_CLASS} />,
    },
    {
      key: "telegram",
      label: "Telegram",
      href: `https://t.me/${cleanTg}`,
      external: true,
      icon: <FaTelegram className={ICON_CLASS} />,
    },
    {
      key: "instagram",
      label: "Instagram",
      href: instagramUrl,
      external: true,
      icon: <FaInstagram className={ICON_CLASS} />,
    },
    {
      key: "viber",
      label: "Viber",
      href: `viber://chat?number=%2B${cleanViber}`,
      external: false,
      icon: <FaViber className={ICON_CLASS} />,
    },
  ];

  const isCircle = variant === "circle";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((item) => (
        <div key={item.key} className="group relative inline-flex">
          <a
            href={item.href}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-label={item.label}
            className={
              isCircle
                ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white text-[var(--page-accent)] transition-colors hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-10 sm:w-10"
                : "inline-flex items-center gap-1.5 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-3 py-1.5 font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--page-accent)] hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)]"
            }
          >
            <span
              className={
                isCircle
                  ? "inline-flex items-center justify-center"
                  : "inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--page-accent)] text-white transition-colors group-hover:bg-[var(--page-accent-hover)]"
              }
            >
              {item.icon}
            </span>

            {!isCircle && <span>{item.label}</span>}
          </a>

          {showTooltips && (
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-[var(--page-foreground)] px-2.5 py-1 font-[family-name:var(--font-sans)] text-[11px] font-semibold text-white opacity-0 shadow-md transition-all duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-within:-translate-y-0.5 group-focus-within:opacity-100"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[var(--page-foreground)]"
              />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}