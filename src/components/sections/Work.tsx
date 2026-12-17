"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FaArrowUpRightFromSquare, FaInstagram, FaPlay } from "react-icons/fa6";

import { CONTACT_DATA } from "@/data/contact";
import { INSTAGRAM_REELS } from "@/data/reels";
import { AppVideo } from "../ui/AppVideo";

export function Work() {
  const t = useTranslations("InstagramReels");
  const [activeId, setActiveId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handlePlay = (id: string) => {
    // Pause any other playing video
    Object.entries(videoRefs.current).forEach(([key, video]) => {
      if (key !== id && video && !video.paused) {
        video.pause();
      }
    });

    const targetVideo = videoRefs.current[id];
    if (targetVideo) {
      setActiveId(id);
      targetVideo.play().catch(() => {
        // Ignore autoplay rejection errors
      });
    }
  };

  return (
    <section
      id="reels"
      aria-labelledby="reels-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        {/* Վերնագիր + Instagram պրոֆիլի հղում */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
              {t("eyebrow")}
            </span>

            <h2
              id="reels-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
            >
              {t("titleStart")}{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.45rem,4.8vw,3.85rem)] font-bold text-[var(--page-accent)]">
                {t("titleItalic")}
              </span>{" "}
            </h2>

            <p className="mt-3 max-w-[54ch] font-[family-name:var(--font-sans)] text-sm leading-[1.7] text-[var(--page-muted)] sm:text-[var(--text-body)]">
              {t("description")}
            </p>
          </div>

          <a
            href={CONTACT_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-5 py-2.5 font-[family-name:var(--font-sans)] text-xs font-bold tracking-[0.12em] uppercase text-[var(--page-foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--page-accent)] hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)]"
          >
            <FaInstagram className="h-4 w-4 text-[var(--page-accent)]" />
            <span>{t("followButton")}</span>
            <FaArrowUpRightFromSquare className="h-3 w-3 opacity-75" />
          </a>
        </div>

        {/* 4 սյունակով 9:16 Reels ցանց */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {INSTAGRAM_REELS.map((reel) => {
            const title = t(`items.${reel.key}.title`);
            const meta = t(`items.${reel.key}.meta`);
            const isPlaying = activeId === reel.id;

            return (
              <div
                key={reel.id}
                className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-[var(--page-border)] bg-black shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--page-accent)] sm:rounded-3xl"
              >
                <AppVideo
                  ref={(el) => {
                    videoRefs.current[reel.id] = el;
                  }}
                  src={reel.reelUrl}
                  poster={reel.coverImage}
                  playsInline
                  preload="metadata"
                  controls={isPlaying}
                  onPause={() => {
                    if (activeId === reel.id) {
                      setActiveId(null);
                    }
                  }}
                  onEnded={() => {
                    if (activeId === reel.id) {
                      setActiveId(null);
                    }
                  }}
                  className="h-full w-full object-cover"
                />

                {/* Overlay shown only when video is not playing */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => handlePlay(reel.id)}
                    aria-label={`${title} — ${t("watchLabel")}`}
                    className="absolute inset-0 cursor-pointer text-left"
                  >
                    {/* Մեղմ մուգ գրադիենտ՝ տեքստի ընթեռնելիության համար */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 transition-opacity duration-300 group-hover:from-black/85"
                    />

                    {/* Վերին աջ Instagram պիտակ */}
                    <div className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[var(--page-accent)] shadow-xs backdrop-blur-xs transition-transform duration-200 group-hover:scale-105">
                      <FaInstagram className="h-4 w-4" />
                    </div>

                    {/* Կենտրոնական Play կոճակ */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-[var(--page-accent)]/90 text-white shadow-md transition-all duration-200 group-hover:scale-110 group-hover:bg-[var(--page-accent)] sm:h-14 sm:w-14">
                        <FaPlay className="ml-0.5 h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                    </div>

                    {/* Ստորին նկարագրություն */}
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                      <span className="block font-[family-name:var(--font-sans)] text-[10px] font-bold tracking-[0.16em] uppercase text-white/80 sm:text-[11px]">
                        {meta}
                      </span>
                      <p className="mt-1 line-clamp-2 font-[family-name:var(--font-sans)] text-xs font-bold leading-snug text-white sm:text-sm">
                        {title}
                      </p>
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}