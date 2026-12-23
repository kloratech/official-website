/** Preselect a service in the quote form from anywhere on the page. */
export const QUOTE_EVENT = "kloratech:quote";

export function requestQuote(service: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: service }));
}
