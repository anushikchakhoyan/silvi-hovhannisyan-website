export interface FaqItemConfig {
  id: string;
  key: string;
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: readonly FaqItemConfig[] = [
  { id: "faq-finishes", key: "finishes", defaultOpen: true },
  { id: "faq-shipping", key: "shipping" },
  { id: "faq-quality", key: "quality" },
  { id: "faq-sizes", key: "sizes" },
  { id: "faq-order", key: "order" },
] as const;