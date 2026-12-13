import { PERKS, PERK_RULES } from "@/data/athletes";

export function Perks() {
  return (
    <div className="perks">
      <p className="fold-intro">Based on the size of a single investment. Perks are not part of the security.</p>
      <ol className="perk-list">
          {PERKS.map((p) => (
            <li key={p.title}>
              <span className="tier">{p.tier}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </li>
          ))}
      </ol>
      <p className="note micro">{PERK_RULES}</p>
    </div>
  );
}
