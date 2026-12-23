"use client";

import { useEffect } from "react";

import { grantTimetableAccess } from "@/lib/timetableAccess";

/** Unlocks the timetable for visitors who are already leads (they've just
 *  booked, or came from one of our emails), so they aren't asked again. */
export default function GrantTimetableAccess() {
  useEffect(() => {
    grantTimetableAccess();
  }, []);
  return null;
}
