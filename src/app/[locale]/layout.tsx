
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

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://anushikchakhoyan.github.io";

const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ??
  "/silvi-hovhannisyan-website"
).replace(/\/$/, "");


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

  const localeUrl = `${BASE_PATH}/${locale}/`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${title}`,
      template: `%s | ${title}`,
    },
    description,
    icons: {
      icon: `${BASE_PATH}/favicon.ico`,
      shortcut: `${BASE_PATH}/favicon.ico`,
    },
    alternates: {
      canonical: localeUrl,
      languages: {
        en: `${BASE_PATH}/en/`,
        hy: `${BASE_PATH}/hy/`,
        "x-default": `${BASE_PATH}/hy/`,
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
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/og-image.png"],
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
        <NextIntlClientProvider
          messages={messages}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
