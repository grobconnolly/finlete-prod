"use client";

import { useId, useRef, useState } from "react";
import { SIM } from "@/data/home";
import { SIM_CLASS_CAREER_PAY, SIM_FIRST_YEAR, SIM_SCENARIOS, type SimScenario } from "@/data/simClass";
import { rangePct, useAnimatedNumber } from "@/components/fx/useAnimatedNumber";

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/** $359.2M, $3.74B. For MLB pay totals, where the last dollar is noise. */
function bigMoney(n: number) {
  if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return "$" + (n / 1e6).toFixed(1) + "M";
  return money(n);
}

function trimPct(frac: number) {
  return (frac * 100)
    .toFixed(3)
    .replace(/0+$/, "")
    .replace(/\.$/, "");
}

/** What $1 invested is paid per $1 of MLB pay, after the management fee. */
const PAID_PER_DOLLAR =
  (SIM.pctPerAgreement * (1 - SIM.managementFee)) / (SIM.sharesPerAgreement * SIM.sharePrice);

/**
 * Yearly rate that discounts the payouts back to the $1 invested. The $1 goes
 * in at the start of the first year and each season's payout arrives at the
 * end of that year. Null when nothing is ever paid: the money is simply lost.
 */
function irr(payouts: readonly number[]): number | null {
  if (payouts.reduce((a, b) => a + b, 0) <= 0) return null;
  const npv = (r: number) => payouts.reduce((a, p, i) => a + p / Math.pow(1 + r, i + 1), -1);
  let lo = -0.99;
  let hi = 10;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (npv(mid) > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function describe(s: SimScenario) {
  /** Payout each year per $1 invested. */
  const perDollar = s.payByYear.map((pay) => (pay * PAID_PER_DOLLAR) / s.split);
  const multiple = perDollar.reduce((a, b) => a + b, 0);
  const best = perDollar.reduce((bi, v, i) => (v > perDollar[bi] ? i : bi), 0);
  /** Paid so far, per $1 invested, at the end of each year. */
  const soFar: number[] = [];
  perDollar.forEach((v, i) => soFar.push(v + (i ? soFar[i - 1] : 0)));
  const paidBack = soFar.findIndex((v) => v >= 1);
  return {
    ...s,
    perDollar,
    soFar,
    multiple,
    best,
    max: perDollar[best],
    totalPay: s.payByYear.reduce((a, b) => a + b, 0),
    rate: irr(perDollar),
    paidBackYear: paidBack < 0 ? null : SIM_FIRST_YEAR + paidBack,
  };
}

const SCENARIOS = SIM_SCENARIOS.map(describe);
const LAST_YEAR = SIM_FIRST_YEAR + SIM_SCENARIOS[0].payByYear.length - 1;
/** Of the 100, how many paid back less than was put into them. */
const CLASS_SHORT = SIM_CLASS_CAREER_PAY.filter((pay) => pay * PAID_PER_DOLLAR < 1).length;

const multipleLabel = (m: number) => (m > 0 ? m.toFixed(1) + "x" : "0x");
const rateLabel = (r: number | null) =>
  r === null ? "−100%" : (r < 0 ? "−" : "") + Math.abs(r * 100).toFixed(1) + "%";

export function Simulator() {
  const [inv, setInv] = useState<number>(SIM.initial);
  const [pick, setPick] = useState<string>(SCENARIOS[0].id);
  const [year, setYear] = useState<number | null>(null);
  const rangeId = useId();
  const chartId = useId();
  const chart = useRef<HTMLDivElement>(null);

  // On a phone the chart can sit below the fold: bring it into view so the tap visibly does something.
  const choose = (id: string) => {
    setPick(id);
    setYear(null);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() =>
      chart.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" }),
    );
  };

  // Figures roll toward the slider value instead of jumping.
  const shown = useAnimatedNumber(inv);
  const shares = shown / SIM.sharePrice;
  const frac = (shares * SIM.pctPerAgreement) / SIM.sharesPerAgreement;

  const sel = SCENARIOS.find((s) => s.id === pick) ?? SCENARIOS[0];
  const at = year ?? sel.best;
  const readout =
    sel.multiple > 0
      ? `${year === null ? "Best year, " : ""}${SIM_FIRST_YEAR + at}: ${money(shown * sel.perDollar[at])} paid`
      : "Every year: $0 paid";

  let note: string;
  if (sel.multiple === 0) {
    note = `He never reached MLB, so every year paid $0.${shown > 0 ? ` You would have lost your ${money(shown)}.` : ""}`;
  } else if (sel.paidBackYear === null) {
    note = `The payouts never added up to your ${money(shown)}.${shown > 0 ? ` You would have been paid ${money(shown * sel.multiple)} in total.` : ""}`;
  } else {
    note = `The payouts passed your ${money(shown)} in ${sel.paidBackYear}.`;
  }
  if (sel.id === "class") {
    note += ` ${CLASS_SHORT} of the 100 paid back less than was put into them.`;
  }

  const table = sel.perDollar.map((v, i) => ({
    year: SIM_FIRST_YEAR + i,
    paid: shown * v,
    total: shown * sel.soFar[i],
  }));

  return (
    <section className="section sim-wrap slash-top" id="simulator">
      <div className="wrap">
        <div className="sim">
          <div className="sim-head">
            <h2 className="h2">Investment simulator: it&apos;s {SIM_FIRST_YEAR}</h2>
            <span className="sim-tag">Illustration</span>
          </div>
          <p className="sim-intro">
            Say Finlete gave each of these four prospects $100,000 for 1% of his potential
            MLB earnings: 100,000 shares at $1. How much would you have put in?
          </p>

          <div className="sim-slider">
            <label htmlFor={rangeId}>Your investment</label>
            <span className="amount" aria-live="polite">
              {money(shown)}
            </span>
            <input
              id={rangeId}
              className="sim-range"
              type="range"
              min={SIM.min}
              max={SIM.max}
              step={SIM.step}
              value={inv}
              style={{ "--pct": rangePct(inv, SIM.min, SIM.max) } as React.CSSProperties}
              onChange={(e) => setInv(Number(e.target.value))}
              aria-valuetext={money(inv)}
            />
            <div className="range-ends">
              <span>{money(SIM.min)}</span>
              <span>{money(SIM.max)}</span>
            </div>
          </div>

          <div className="simx" role="group" aria-label="Pick one to see it year by year">
            <div className="simx-head" aria-hidden="true">
              <span>Pick one to see it year by year</span>
              <span>
                MLB pay, {SIM_FIRST_YEAR} to {LAST_YEAR}
              </span>
              <span>Paid to you</span>
              <span>Multiple (MOIC)</span>
              <span>Yearly return (IRR)</span>
            </div>
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`simx-row${s.id === sel.id ? " on" : ""}`}
                aria-pressed={s.id === sel.id}
                aria-controls={chartId}
                onClick={() => choose(s.id)}
              >
                <span className="simx-who">
                  <b>{s.name}</b>
                  <span>{s.meta}</span>
                </span>
                <span className="simx-cell">
                  <span className="k">
                    MLB pay, {SIM_FIRST_YEAR} to {LAST_YEAR}
                  </span>
                  <span className="ks" aria-hidden="true">
                    MLB pay
                  </span>
                  <span className="v">{bigMoney(s.totalPay)}</span>
                </span>
                <span className="simx-cell">
                  <span className="k">Paid to you</span>
                  <span className="ks" aria-hidden="true">
                    Paid to you
                  </span>
                  <span className="v">{money(shown * s.multiple)}</span>
                </span>
                <span className="simx-cell">
                  <span className="k">Multiple (MOIC)</span>
                  <span className="ks" aria-hidden="true">
                    MOIC
                  </span>
                  <span className="v">{multipleLabel(s.multiple)}</span>
                </span>
                <span className="simx-cell">
                  <span className="k">Yearly return (IRR)</span>
                  <span className="ks" aria-hidden="true">
                    IRR
                  </span>
                  <span className="v">{rateLabel(s.rate)}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="simy" id={chartId} ref={chart}>
            <div className="simy-top">
              <h3>Paid to you each year: {sel.name}</h3>
              <p className="simy-read" aria-live="polite">
                {readout}
              </p>
            </div>
            <ol className="simy-bars" onMouseLeave={() => setYear(null)}>
              {sel.perDollar.map((v, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className={`simy-bar${sel.multiple > 0 && i === at ? " on" : ""}`}
                    aria-label={`${SIM_FIRST_YEAR + i}: ${money(shown * v)} paid`}
                    onMouseEnter={() => setYear(i)}
                    onFocus={() => setYear(i)}
                    onBlur={() => setYear(null)}
                    onClick={() => setYear(i)}
                  >
                    <span
                      style={{ height: v > 0 ? `max(2px, ${((v / sel.max) * 100).toFixed(2)}%)` : 0 }}
                    />
                  </button>
                  {i % 4 === 0 && <span className="simy-yr">{SIM_FIRST_YEAR + i}</span>}
                </li>
              ))}
            </ol>
            <p className="simy-note">{note}</p>
            <details className="simy-table">
              <summary>Every year as a table</summary>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Paid that year</th>
                    <th scope="col">Paid so far</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((r) => (
                    <tr key={r.year}>
                      <th scope="row">{r.year}</th>
                      <td>{money(r.paid)}</td>
                      <td>{money(r.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </div>

          <p className="sim-working sim-fine">
            Each share is 1% of his potential MLB earnings divided by 100,000. {money(shown)} buys{" "}
            {Math.round(shares).toLocaleString("en-US")} shares, which is {trimPct(frac)}% of his MLB pay,
            less a 10% management fee. For all 100, the same {money(shown)} is split evenly across 100
            such deals.
          </p>
          <p className="sim-working sim-fine">
            Multiple (MOIC) is everything paid to you divided by what you put in. Yearly return (IRR)
            assumes you invest at the start of {SIM_FIRST_YEAR} and each season&apos;s payout arrives at
            the end of that year. MLB pay is counted from {SIM_FIRST_YEAR} to {LAST_YEAR}. Pay under
            contracts that run past {LAST_YEAR} is not counted.
          </p>
          <p className="sim-disclaimer">
            These players are not Finlete athletes. Finlete did not exist in {SIM_FIRST_YEAR} and nobody
            made these investments. This is an illustration using past careers. Past careers do not predict
            what any prospect will be paid. You can lose your entire investment.
          </p>
        </div>
      </div>
    </section>
  );
}
