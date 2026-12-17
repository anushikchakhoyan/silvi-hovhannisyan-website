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
  instagramUrl: "https://www.instagram.com/ktav.armenia/"
} as const;

export type SocialChannel = {
  key: string;
  label: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
}
