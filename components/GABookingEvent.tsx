"use client";

import { useEffect } from "react";

import { fireGaBooking } from "@/lib/gaLead";

// Reports a completed booking to GA4. Use only on /thank-you, which the Kihon
// calendar redirects to after a booking.
export default function GABookingEvent() {
  useEffect(() => {
    // gtag loads with strategy="afterInteractive" — retry once after 1s if not ready yet.
    if (!fireGaBooking()) {
      const t = setTimeout(fireGaBooking, 1000);
      return () => clearTimeout(t);
    }
  }, []);

  return null;
}
