// Remembers that this browser has filled in the enquiry form, so the timetable
// pages can ask for details first (see components/TimetableGate.tsx).
//
// Kept separate from gaLead.ts's lead timestamp on purpose: that one is only
// written once Google Analytics has loaded, so anyone with an ad blocker would
// never be marked as having submitted, and would be asked again on every visit.

const ACCESS_KEY = "kkgc_timetable_unlocked";
const ACCESS_MS = 30 * 24 * 60 * 60 * 1000;

export const TIMETABLE_UNLOCKED_EVENT = "timetable-unlocked";

/** True if this browser submitted the form in the last 30 days. Also true when
 *  storage is blocked (some private modes): better to show the timetable than
 *  trap someone in a form they can never get past. */
export function hasTimetableAccess(): boolean {
  try {
    const at = Number(localStorage.getItem(ACCESS_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < ACCESS_MS;
  } catch {
    return true;
  }
}

export function grantTimetableAccess(): void {
  try {
    localStorage.setItem(ACCESS_KEY, String(Date.now()));
  } catch {
    // Storage blocked: hasTimetableAccess() already lets this browser through.
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(TIMETABLE_UNLOCKED_EVENT));
  }
}
