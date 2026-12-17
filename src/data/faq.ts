export interface FaqItemConfig {
  id: string;
  key: string;
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: readonly FaqItemConfig[] = [
  { id: "faq-timeline", key: "timeline", defaultOpen: true },
  { id: "faq-included", key: "included" },
  { id: "faq-shipping", key: "shipping" },
  { id: "faq-finishes", key: "finishes" },
  { id: "faq-payment", key: "payment" },
] as const;