import type { ReactNode } from "react";
import { AnimatedDetails } from "@/components/fx/AnimatedDetails";
import { PlusIcon } from "@/components/home/Faq";

/**
 * One closed row in the offering page's details list: a title, a line saying
 * what is inside, and the full section when opened. The content is in the page
 * either way, so it stays searchable and a link to its id opens it.
 */
export function Fold({
  id,
  title,
  hint,
  children,
}: {
  id: string;
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <AnimatedDetails
      id={id}
      className="fold"
      openOnHash
      summary={
        <>
          <span className="fold-text">
            <h3>{title}</h3>
            <span>{hint}</span>
          </span>
          <PlusIcon />
        </>
      }
    >
      <div className="fold-body">{children}</div>
    </AnimatedDetails>
  );
}
