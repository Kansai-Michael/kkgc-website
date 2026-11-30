"use client";

import { usePathname } from "next/navigation";

import { useContactModal } from "@/components/ContactModal";

// Phone-only bar pinned to the bottom of the screen with the two actions that
// matter: book (opens the enquiry popup) and call. Three-quarters of visitors
// are on mobile, where the header buttons scroll out of reach.
//
// Hidden on /thank-you — those visitors have already booked.
export default function MobileActionBar() {
  const pathname = usePathname();
  const { openModal } = useContactModal();

  if (pathname?.startsWith("/thank-you")) return null;

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the footer. */}
      <div className="h-20 md:hidden" aria-hidden="true" />
      <div
        className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[#003087]/95 backdrop-blur border-t border-white/10 px-4 pt-3 flex gap-3"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <button
          onClick={() => openModal()}
          className="flex-1 bg-[#FFB800] text-[#001040] font-bold py-3 rounded-lg"
        >
          Book a free class
        </button>
        <a
          href="tel:0489265960"
          className="border-2 border-white text-white font-bold px-5 py-3 rounded-lg"
          aria-label="Call Kansai Karate Gold Coast on 0489 265 960"
        >
          📞 Call
        </a>
      </div>
    </>
  );
}
