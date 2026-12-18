import Link from "next/link";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { SocialLinks } from "../ui/SocialLinks";
import LanguageSwitcher from "./LanguageSwitcher";

const PERSONAL_SITE = {
  name: "Anush Chakhoyan",
  href: "https://anushui.dev/hy/project-request",
} as const;

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navigation");
  const year = new Date().getFullYear();

  const footerColumns = [
    {
      title: t("columns.sections"),
      items: [
        { href: "#about", label: tNav("about") },
        { href: "#faq", label: tNav("faq") },
      ],
    },
    {
      title: t("columns.finishes"),
      items: [
         { href: "#canvas-sizes", label: tNav("canvasSizes") },
        { href: "#canvas-sizes", label: t("links.synthetic") },
        { href: "#canvas-sizes", label: t("links.cotton") },
      ],
    },
    {
      title: t("columns.studio"),
      items: [
        { href: "#feedbacks", label: tNav("feedbacks") },
         { href: "#contact", label: tNav("contact") },
      ],
    },
  ];

  return (
    <footer
      id="footer"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] px-[var(--page-gutter)] pt-12 pb-10 text-[var(--page-foreground)] sm:pt-14"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <Link
              href="#hero"
              aria-label="Ktav"
              className="inline-flex items-center gap-2.5"
            >
              <Logo />
            </Link>

            <p className="mt-3 font-[family-name:var(--font-sans)] text-xs font-bold tracking-[0.14em] uppercase text-[var(--page-accent)]">
              {t("slogan")}
            </p>

            <p className="mt-2.5 mb-4 max-w-[40ch] font-[family-name:var(--font-sans)] text-xs leading-[1.65] text-[var(--page-muted)] sm:text-sm">
              {t("tagline")}
            </p>

            <LanguageSwitcher />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:justify-items-end">
            {footerColumns.map((col) => (
              <div key={col.title} className="w-full max-w-[180px]">
                <p className="font-[family-name:var(--font-sans)] text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--page-foreground)]">
                  {col.title}
                </p>

                <ul className="mt-3.5 flex flex-col gap-2">
                  {col.items.map((item) => (
                    <li key={`${col.title}-${item.label}`}>
                      <Link
                        href={item.href}
                        className="inline-block font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--page-muted)] transition-colors hover:text-[var(--page-accent)] sm:text-xs"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Հորիզոնական բաժանարար գիծ */}
        <hr className="border-[var(--page-border)]" />

        {/* Ստորին կենտրոնացված հատված՝ սոցիալական իկոնկաներ, copyright և անձնական կայք */}
        <div className="mt-8 flex flex-col items-center text-center">
          <SocialLinks variant="circle" showTooltips className="justify-center" />

          <p className="mt-5 text-xs text-[var(--page-muted)]">
            {t("copyright", { year })}
          </p>

          <p className="mt-1.5 text-xs font-medium text-[var(--page-foreground)]/80">
            {t("builtByPrefix")}{" "}
            <a
              href={PERSONAL_SITE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--page-accent)] underline-offset-4 transition-colors hover:underline"
            >
              {PERSONAL_SITE.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}