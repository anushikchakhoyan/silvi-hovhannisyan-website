import type React from "react";

export type ContactProps = {
  phone?: string;
  whatsappPhone?: string;
  viberPhone?: string;
  telegramUsername?: string;
  email?: string;
  instagramUrl?: string;
};

export const CONTACT_DATA: ContactProps = {
  phone: "+(374) 93416145",
  whatsappPhone: "093416145",
  viberPhone: "093416145",
  telegramUsername: "093416145",
  email: "ktavner.printing@mail.ru",
  instagramUrl: "https://www.instagram.com/ktav.armenia/",
} as const;

export type SocialChannel = {
  key: string;
  label: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
};

function toInternationalDigits(raw?: string): string {
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 9) {
    return `374${digits.slice(1)}`;
  }
  return digits;
}

export function getContactLinks(data: ContactProps = CONTACT_DATA) {
  const phoneDigits = toInternationalDigits(data.phone || data.whatsappPhone);
  const waDigits = toInternationalDigits(data.whatsappPhone);
  const viberDigits = toInternationalDigits(data.viberPhone);
  const tgValue = data.telegramUsername?.trim() || "";
  const tgDigits = toInternationalDigits(tgValue);

  const telegramHref = tgValue
    ? tgDigits.length >= 8 && tgDigits === tgValue.replace(/\D/g, "")
      ? `https://t.me/+${tgDigits}`
      : `https://t.me/${tgValue.replace(/^@/, "")}`
    : undefined;

  return {
    phoneHref: phoneDigits ? `tel:+${phoneDigits}` : undefined,
    whatsappHref: waDigits ? `https://wa.me/${waDigits}` : undefined,
    viberHref: viberDigits ? `viber://chat?number=%2B${viberDigits}` : undefined,
    telegramHref,
    emailHref: data.email ? `mailto:${data.email}` : undefined,
    instagramHref: data.instagramUrl,
  };
}