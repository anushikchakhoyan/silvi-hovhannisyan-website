
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("About");

  return (
    <section
      id="about"
      className="border-t border-border py-28"
    >
      <div className="mx-auto grid max-w-[1280px] gap-16 px-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            {t("label")}
          </p>

          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            {t("title")}
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-muted">
          <p>{t("paragraph1")}</p>
          <p>{t("paragraph2")}</p>
          <p>{t("paragraph3")}</p>
        </div>
      </div>
    </section>
  );
}
