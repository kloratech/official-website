/**
 * Data for the small till demo on the homepage.
 * Interface words are copied from the Kloratech POS app's own translations.
 * Products and prices come from its sample shop.
 */
export type DemoLang = "en" | "si" | "ta";

export const DEMO_LANGS: { id: DemoLang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "si", label: "සිංහල" },
  { id: "ta", label: "தமிழ்" },
];

export const DEMO_WORDS: Record<DemoLang, Record<"sale" | "cart" | "empty" | "total" | "cash" | "card" | "qr" | "credit" | "method" | "complete" | "bill" | "undo", string>> = {
  en: { sale: "New sale", cart: "Cart", empty: "No items added yet.", total: "Total", cash: "Cash", card: "Card", qr: "QR", credit: "Credit", method: "Payment method", complete: "Complete sale", bill: "Bill number", undo: "Remove" },
  si: { sale: "නව අලෙවිය", cart: "කරත්තය", empty: "තවම භාණ්ඩ එකතු කර නැත.", total: "එකතුව", cash: "මුදල්", card: "කාඩ්පත", qr: "QR", credit: "ණය", method: "ගෙවීමේ ක්‍රමය", complete: "විකිණීම අවසන් කරන්න", bill: "බිල් අංකය", undo: "ඉවත් කරන්න" },
  ta: { sale: "புதிய விற்பனை", cart: "கூடை", empty: "பொருட்கள் இன்னும் சேர்க்கப்படவில்லை.", total: "மொத்தம்", cash: "பணம்", card: "அட்டை", qr: "QR", credit: "கடன்", method: "கட்டண முறை", complete: "விற்பனையை முடிக்கவும்", bill: "பில் எண்", undo: "அகற்று" },
};

export interface DemoProduct {
  id: string;
  name: string;
  price: number;
}

export const DEMO_PRODUCTS: DemoProduct[] = [
  { id: "BREAD", name: "Bread loaf", price: 160 },
  { id: "MILK", name: "Milk powder 400 g", price: 980 },
  { id: "EGG", name: "Eggs (10)", price: 420 },
  { id: "TEA", name: "Tea leaves 400 g", price: 890 },
  { id: "COLA", name: "Cola 500 ml", price: 180 },
  { id: "BISC", name: "Cream biscuits", price: 120 },
  { id: "DHAL", name: "Red dhal 1 kg", price: 410 },
  { id: "RICE", name: "Samba rice 5 kg", price: 1450 },
];
