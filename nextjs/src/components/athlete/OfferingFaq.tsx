import Link from "next/link";
import { offeringFaqs, type Athlete } from "@/data/athletes";
import { PlusIcon } from "@/components/home/Faq";
import { AnimatedDetails } from "@/components/fx/AnimatedDetails";

export function OfferingFaq({ a }: { a: Athlete }) {
  return (
    <div className="faq-list">
      <p className="fold-intro">
        Short answers. The Form C has the full terms. <Link href="/#faqs">More questions</Link>
      </p>
      <div className="faq">
        {offeringFaqs(a).map((f) => (
          <AnimatedDetails
            key={f.q}
            summary={
              <>
                {f.q}
                <PlusIcon />
              </>
            }
          >
            <p>{f.a}</p>
          </AnimatedDetails>
        ))}
      </div>
    </div>
  );
}
