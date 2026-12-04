import { offeringFaqs, type Athlete } from "@/data/athletes";
import { Fold } from "./Fold";
import { Bio } from "./Bio";
import { Terms } from "./Terms";
import { Spotlight } from "./Spotlight";
import { Perks } from "./Perks";
import { OfferingFaq } from "./OfferingFaq";

/**
 * Everything a careful reader wants and a first visit does not need: the full
 * profile, the full terms, press, perks and questions. Each is one closed row,
 * so the page above stays short and nothing is taken away.
 */
export function OfferingDetails({ a }: { a: Athlete }) {
  const open = a.status === "open" && !!a.offering?.cartUrl;
  const posts = a.spotlight?.length ?? 0;
  const term = a.offering?.termYears ?? 25;
  return (
    <section className="section slash-top details" id="details">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">The details</h2>
          <p className="lead">Everything else is here. Open what you want to read.</p>
        </div>
        <div className="folds">
          {!a.bundle && (a.bio || a.stats) ? (
            <Fold
              id="athlete"
              title="Profile and season stats"
              hint={a.stats ? "Who he is, where he ranks and his numbers by season." : "Who he is and where he plays."}
            >
              <Bio a={a} />
            </Fold>
          ) : null}
          {a.offering && (
            <Fold
              id="terms"
              title={open ? "Full terms and documents" : "Terms of the closed offering"}
              hint={`Total shares, the raise limits, what the ${term} years covers, and the Form C.`}
            >
              <Terms a={a} />
            </Fold>
          )}
          {posts > 0 && (
            <Fold id="spotlight" title="What scouts and writers say" hint={`${posts} posts on X, quoted in part.`}>
              <Spotlight a={a} />
            </Fold>
          )}
          {open && (
            <Fold id="perks" title="Perks for investors" hint="Extras for larger investments. Not part of the security.">
              <Perks />
            </Fold>
          )}
          <Fold
            id="faq"
            title="Questions before you invest"
            hint={`${offeringFaqs(a).length} short answers on fees, payments and changing your mind.`}
          >
            <OfferingFaq a={a} />
          </Fold>
        </div>
      </div>
    </section>
  );
}
