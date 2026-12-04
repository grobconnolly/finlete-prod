import Image from "next/image";
import { LINKS } from "@/data/home";

/** An offer to book a one-on-one meeting with the CEO. Hidden until a booking link is set. */
export function MeetRob() {
  if (!LINKS.bookRob) return null;
  return (
    <section className="meet" id="meet">
      <div className="wrap">
        <div className="meet-photo">
          {/* Served as is: the optimizer's re-compressed copies looked soft at this size. */}
          <Image src="/img/home/rob-connolly.webp" width={640} height={640} alt="" unoptimized />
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
