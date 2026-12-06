"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Collapse } from "../ui/Collapse";
import { FAQ_ITEMS } from "@/data/faq";

export function FAQ() {
  const t = useTranslations("FAQ");
  const initialOpenId =
    FAQ_ITEMS.find((item) => item.defaultOpen)?.id ?? FAQ_ITEMS[0]?.id ?? null;
  const [openId, setOpenId] = useState<string | null>(initialOpenId);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto flex max-w-[820px] flex-col items-center">
        {/* Կենտրոնացված վերնագիր և նկարագրություն */}
        <div className="text-center">
          <span className="mb-3 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
            {t("eyebrow")}
          </span>

          <h2
            id="faq-heading"
            className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
          >
            {t("titleStart")}{" "}
            <span className="font-[family-name:var(--font-italic)] text-[clamp(2.45rem,4.8vw,3.85rem)] font-bold text-[var(--page-accent)]">
              {t("titleItalic")}
            </span>{" "}
            {t("titleEnd")}
          </h2>

          <p className="mx-auto mt-4 max-w-[54ch] font-[family-name:var(--font-sans)] text-sm leading-[1.7] text-[var(--page-muted)] sm:text-[var(--text-body)]">
            {t("description")}
          </p>
        </div>

        {/* Կենտրոնացված Accordion ցանկ */}
        <div className="mt-9 flex w-full flex-col gap-3">
          {FAQ_ITEMS.map((item) => (
            <Collapse
              key={item.id}
              title={t(`items.${item.key}.question`)}
              open={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            >
              {t(`items.${item.key}.answer`)}
            </Collapse>
          ))}
        </div>
      </div>
    </section>
  );
}