"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "../ui/Button";

type ContactProps = {
  eyebrow?: string;
  titleStart?: string;
  titleItalic?: string;
  titleEnd?: string;
  description?: string;
  telegramUsername?: string;
  whatsappPhone?: string;
  whatsappPrefillText?: string;
};

export function Contact({
  eyebrow = "Get in touch",
  titleStart = "Start a",
  titleItalic = "conversation",
  titleEnd = "with Ktav.",
  description = "Scan the QR code to open our Telegram chat directly on your phone, or use the quick buttons below to reach us on WhatsApp or Telegram.",
  telegramUsername = "ktav_printing",
  whatsappPhone = "37400000000",
  whatsappPrefillText = "Hello Ktav, I would like to ask about canvas sizes and custom prints.",
}: ContactProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const cleanUsername = telegramUsername.replace(/^@/, "");
  const telegramUrl = `https://t.me/${cleanUsername}`;
  const cleanPhone = whatsappPhone.replace(/[^\d]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    whatsappPrefillText
  )}`;

  useEffect(() => {
    let isMounted = true;

    QRCode.toDataURL(telegramUrl, {
      width: 280,
      margin: 2,
      color: {
        dark: "#191919",
        light: "#ffffff",
      },
    })
      .then((url) => {
        if (isMounted) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (isMounted) {
          setQrDataUrl("");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [telegramUrl]);

  const openExternalLink = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] overflow-hidden rounded-3xl bg-[var(--page-accent)] px-6 py-10 text-white shadow-sm sm:rounded-[32px] sm:px-10 sm:py-14 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Ձախ մաս՝ վերնագիր, նկարագրություն և WhatsApp / Telegram կոճակներ */}
          <div className="lg:col-span-7">
            <span className="mb-3 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-white/85">
              {eyebrow}
            </span>

            <h2
              id="contact-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white"
            >
              {titleStart}{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.55rem,5.4vw,4.2rem)] font-bold text-white">
                {titleItalic}
              </span>{" "}
              {titleEnd}
            </h2>

            <p className="mt-5 max-w-[54ch] font-[family-name:var(--font-sans)] text-sm leading-[1.7] text-white/90 sm:text-[var(--text-body)]">
              {description}
            </p>

            {/* Կոճակներ՝ սպիտակ ֆոն + outline + hover + փոքր չափս mobile-ի համար */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                size="sm"
                variant="outline"
                onClick={() => openExternalLink(whatsappUrl)}
                className="border-white bg-white text-[var(--page-foreground)] hover:border-white hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent-dark)] sm:h-10 sm:px-5 sm:text-sm"
              >
                WhatsApp
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => openExternalLink(telegramUrl)}
                className="border-white bg-white text-[var(--page-foreground)] hover:border-white hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent-dark)] sm:h-10 sm:px-5 sm:text-sm"
              >
                Telegram
              </Button>
            </div>
          </div>

          {/* Աջ մաս՝ Telegram չատի QR կոդ */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="flex w-full max-w-[300px] flex-col items-center rounded-2xl border border-white/30 bg-white p-5 text-center text-[var(--page-foreground)] shadow-xs sm:p-6">
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--page-accent)]">
                Scan For Telegram Chat
              </span>

              <div className="mt-4 flex h-48 w-48 items-center justify-center overflow-hidden rounded-xl border border-[var(--page-border)] bg-white p-2 sm:h-52 sm:w-52">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR code to open Telegram chat with @${cleanUsername}`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span className="text-[var(--text-small)] text-[var(--page-muted)]">
                    Loading QR...
                  </span>
                )}
              </div>

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 font-[family-name:var(--font-sans)] text-[var(--text-small)] font-bold text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)]"
              >
                @{cleanUsername}
              </a>
              <span className="mt-1 text-xs text-[var(--page-muted)]">
                Point camera to start chat
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}