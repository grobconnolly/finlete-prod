const STEPS = [
  {
    n: 1,
    title: "He sells 1% of his MLB pay",
    body: "A minor leaguer agrees to pay 1% of his MLB pay for 25 years. He gets capital now, with no debt.",
  },
  {
    n: 2,
    title: "Fans buy it in shares",
    body: "Finlete splits that 1% into 100,000 equal shares. What fans pay for them goes to the athlete, up front.",
  },
  {
    n: 3,
    title: "Then he plays",
    body: "His career decides what the shares pay. There are two endings.",
  },
];

const MECHANICS = [
  {
    dt: "The agreement",
    dd: "An Income Share Agreement between the athlete and Finlete. He agrees to pay a set % of his MLB pay for 25 years.",
  },
  {
    dt: "The shares",
    dd: "Athlete-specific preferred stock issued by Finlete Funding, Inc. In this example, 100,000 equal shares. Buy 1,000 and you hold one piece in a hundred.",
  },
  {
    dt: "How the 1% is collected",
    dd: "His MLB pay lands in a shared bank account first. The account sends 99% to him and 1% to Finlete under the agreement.",
  },
  {
    dt: "What shareholders receive",
    dd: "The 1%, split by shares held, less a 10% management fee.",
  },
];

/**
 * How Finlete works: three steps, then the two endings side by side at equal
 * weight. The plumbing (agreement, share class, bank account) sits behind
 * "The full mechanics". Dollar outcomes stay in the simulator below.
 */
export function MoneyFlow() {
  return (
    <section className="section money light slash-top" id="how-it-works">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">How Finlete works</h2>
          <p className="lead">
            An athlete sells a small % of his future MLB pay. Fans buy it in shares.
          </p>
        </div>

        <ol className="hw-steps">
          {STEPS.map((s) => (
            <li className="hw-step" key={s.n}>
              <span className="hw-n" aria-hidden="true">
                {s.n}
              </span>
              <div className="hw-step-text">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="hw-ends">
          <div className="hw-end win">
            <h3>If he reaches MLB</h3>
            <p className="hw-num">1%</p>
            <p className="hw-claim">of every MLB paycheck goes to shareholders, for 25 years.</p>
            <p className="hw-fine">
              Of every $100 his club pays him, he keeps $99. Shareholders split the $1 by shares
              held, less a 10% management fee.
            </p>
            <a className="btn btn-primary" href="#simulator">
              Try it with three 2012 prospects
            </a>
          </div>
          <div className="hw-end lose">
            <h3>If he never reaches MLB</h3>
            <p className="hw-num">$0</p>
            <p className="hw-claim">The agreement pays nothing.</p>
            <p className="hw-fine">
              Shareholders lose their entire investment. He owes nothing back.
            </p>
          </div>
        </div>

        <details className="hw-more">
          <summary>The full mechanics</summary>
          <dl>
            {MECHANICS.map((m) => (
              <div key={m.dt}>
                <dt>{m.dt}</dt>
                <dd>{m.dd}</dd>
              </div>
            ))}
          </dl>
        </details>

        <p className="hw-note">
          Example: a 1% agreement split into 100,000 shares. Each offering&apos;s Form C states its
          own percentage, share count and terms.
        </p>
      </div>
    </section>
  );
}
