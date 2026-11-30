// GA4 lead events.
//
// There are two ways in: the enquiry popup, and a Kihon booking that redirects
// to /thank-you. Most people do both: popup → timetable → book. Until Dec 2026
// each step fired its own generate_lead, so GA4 reported about 2× the leads
// Kihon received (18 vs 10 for 17–30 Nov 2026).
//
// Now generate_lead fires once per person (remembered for 30 days, matching how
// Kihon merges a repeat enquiry into the same family). A booking also fires
// book_trial every time, so bookings can still be counted on their own.

const LEAD_KEY = "kkgc_ga_lead_at";
const DEDUPE_MS = 30 * 24 * 60 * 60 * 1000;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function gtag(): ((...args: any[]) => void) | null {
  if (typeof window === "undefined") return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const g = (window as any).gtag;
  return typeof g === "function" ? g : null;
}

function alreadyCounted(): boolean {
  try {
    const at = Number(localStorage.getItem(LEAD_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < DEDUPE_MS;
  } catch {
    return false; // storage blocked: a possible duplicate beats a missed lead
  }
}

function markCounted(): void {
  try {
    localStorage.setItem(LEAD_KEY, String(Date.now()));
  } catch {
    // ignore
  }
}

/** Fire generate_lead unless this browser was counted in the last 30 days.
 *  Returns false only when gtag isn't loaded yet, so the caller can retry. */
export function fireGaLead(params: Record<string, string> = {}): boolean {
  const g = gtag();
  if (!g) return false;
  if (!alreadyCounted()) {
    g("event", "generate_lead", params);
    markCounted();
  }
  return true;
}

/** Fire book_trial (every booking) plus generate_lead (if not yet counted).
 *  Returns false when gtag isn't loaded yet, so the caller can retry. */
export function fireGaBooking(): boolean {
  const g = gtag();
  if (!g) return false;
  g("event", "book_trial");
  return fireGaLead({ program: "booking" });
}
