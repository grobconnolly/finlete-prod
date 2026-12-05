"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { money, type Athlete, careerOf } from "@/data/athletes";

/**
 * Sticky invest footer. Shown whenever the hero's own invest button is off
 * screen, above or below, so one invest button is in view at a time and never two.
 */
export function InvestBar({ a }: { a: Athlete }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.querySelector("#invest .btn-primary");
    if (!target || !("IntersectionObserver" in window)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- nothing to watch, so the bar stays up
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const o = a.offering;
  if (!o?.cartUrl) return null;
  const head = a.photos.head ?? a.photos.action;
  return (
    <div className={`sticky-invest${show ? " show" : ""}`} aria-hidden={!show}>
      <div className="wrap si-inner">
        <div className="si-who">
          <Image src={head.src} width={head.width} height={head.height} alt="" sizes="48px" />
          <div className="si-name">
            <b>
              {a.firstName} {a.lastName}
            </b>
            <span>
              {a.status === "open" ? "Open offering" : "Sold out"} · {a.position}, {a.organization}
            </span>
          </div>
        </div>
        <div className="si-price">
          <b>{money(o.sharePrice, true)}</b>
          <span>
            <em className="si-per">per share</em>
            {o.minimumInvestment ? ` · min ${money(o.minimumInvestment, true)}` : ""}
          </span>
        </div>
        <p className="si-risk">You can lose your entire investment.</p>
        <a className="btn btn-primary si-btn" href={o.cartUrl} rel="noopener" tabIndex={show ? 0 : -1}>
          Invest in {careerOf(a)}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
