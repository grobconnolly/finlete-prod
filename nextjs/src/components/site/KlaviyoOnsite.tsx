"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** How long a visitor is on the site before the email popup may appear. */
const DELAY_MS = 30_000;
/** Or how far down a page they have scrolled, as a share of its scrollable height. */
const SCROLL_SHARE = 0.5;

/**
 * Klaviyo's onsite script, which is what shows the email signup popup.
 *
 * The popup is set in Klaviyo to open on page load. In the two weeks after
 * the React site launched, 7 in 10 phone visitors closed it within about
 * four seconds of arriving and about 20 people used it. So the script is
 * held back until a visitor has shown some interest (30 seconds on the
 * site, or halfway down a page), and it never starts on a page in
 * `quietPaths`: the open offering pages, where the first screen is the
 * Invest button.
 *
 * Once the script has loaded it stays loaded for the rest of the visit.
 * The footer signup form does not depend on it; that posts to /api/subscribe.
 */
export function KlaviyoOnsite({ quietPaths }: { quietPaths: string[] }) {
  const pathname = usePathname();
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    if (engaged) return;
    const timer = window.setTimeout(() => setEngaged(true), DELAY_MS);
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room > 0 && window.scrollY / room >= SCROLL_SHARE) setEngaged(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [engaged]);

  if (!engaged || quietPaths.includes(pathname)) return null;
  return (
    <Script
      id="klaviyo-onsite"
      strategy="afterInteractive"
      src="https://static.klaviyo.com/onsite/js/Whhpe2/klaviyo.js"
    />
  );
}
