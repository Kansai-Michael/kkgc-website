"use client";

import { useEffect, useState } from "react";

import { useContactModal } from "@/components/ContactModal";
import { hasTimetableAccess, TIMETABLE_UNLOCKED_EVENT } from "@/lib/timetableAccess";

/**
 * Asks for the visitor's details before showing a timetable page.
 *
 * Normally people reach the timetable through the enquiry popup. But Google
 * listed the timetable pages as sitelinks, and anyone with a bookmark or a
 * shared link could also skip the popup. So if this browser hasn't submitted
 * the form, the page stays blurred and the popup opens over it. Closing the
 * popup without submitting sends them back to the program page.
 *
 * It's a soft gate: the timetable is still in the page HTML. The aim is to
 * collect details from ordinary visitors, not to keep the times secret. The
 * pages are noindexed, so Google never sees the blurred version.
 */
export default function TimetableGate({
  program,
  children,
}: {
  /** Program slug, so the popup opens with it already picked. Omit on /timetable. */
  program?: string;
  children: React.ReactNode;
}) {
  const { openModal } = useContactModal();
  // Starts locked so the timetable never flashes on screen before the popup.
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (hasTimetableAccess()) {
      setUnlocked(true);
      return;
    }
    const onUnlock = () => setUnlocked(true);
    window.addEventListener(TIMETABLE_UNLOCKED_EVENT, onUnlock);
    openModal(program, { dismissTo: program ? `/programs/${program}` : "/" });
    return () => window.removeEventListener(TIMETABLE_UNLOCKED_EVENT, onUnlock);
  }, [program, openModal]);

  if (unlocked) return <>{children}</>;

  return (
    <div aria-hidden inert className="blur-md pointer-events-none select-none">
      {children}
    </div>
  );
}
