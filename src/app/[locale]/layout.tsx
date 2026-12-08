
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import {
  Plus_Jakarta_Sans,
  Luckiest_Guy,
  Dancing_Script,
} from "next/font/google";

import { routing } from "@/i18n/routing";

import "../globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const luckiestGuy = Luckiest_Guy({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-logo",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-italic",
  display: "swap",
});

const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ??
  "/silvi-hovhannisyan-website"
).replace(/\/$/, "");

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://anushikchakhoyan.github.io"
).replace(/\/$/, "");

const SITE_BASE_URL = `${SITE_URL}${BASE_PATH}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "hy")) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  const title = t("title");
  const description = t("description");

  const localeUrl = `${SITE_BASE_URL}/${locale}/`;
  const ogImageUrl = `${SITE_BASE_URL}/og-image.png`;
  const faviconUrl = `${SITE_BASE_URL}/favicon.ico`;

  return {
    metadataBase: new URL(SITE_BASE_URL),
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    icons: {
      icon: faviconUrl,
      shortcut: faviconUrl,
    },
    alternates: {
      canonical: localeUrl,
      languages: {
        en: `${SITE_BASE_URL}/en/`,
        hy: `${SITE_BASE_URL}/hy/`,
        "x-default": `${SITE_BASE_URL}/hy/`,
      },
    },
    openGraph: {
      title,
      description,
      url: localeUrl,
      siteName: title,
      locale: locale === "hy" ? "hy_AM" : "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

   if (!hasLocale(routing.locales, locale)) {
      notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${luckiestGuy.variable} ${dancingScript.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
