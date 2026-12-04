import Image from "next/image";
import { LINKS } from "@/data/home";

/** An offer to book a one-on-one meeting with the CEO. Hidden until a booking link is set. */
export function MeetRob() {
  if (!LINKS.bookRob) return null;
  return (
    <section className="meet" id="meet">
      <div className="wrap">
        <div className="meet-photo">
          <Image src="/img/about/rob-connolly.webp" width={480} height={480} alt="" sizes="120px" />
        </div>
        <div className="meet-text">
          <h2 className="h2">Still have questions? Ask Rob.</h2>
          <p className="lead">
            Book a one-on-one meeting with Rob Connolly, Finlete&apos;s co-founder and CEO. Bring your
            questions about how Finlete works.
          </p>
          <p className="meet-note">Rob can explain how Finlete works. He can&apos;t give investment advice.</p>
        </div>
        <a className="btn btn-primary" href={LINKS.bookRob} target="_blank" rel="noopener noreferrer">
          Book a meeting with Rob
        </a>
      </div>
    </section>
  );
}
