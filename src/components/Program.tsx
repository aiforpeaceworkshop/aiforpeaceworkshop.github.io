import program from "@/data/program.json";
import { ACCEPTED_TALKS, NEURIPS_SPEAKERS, ORGANIZERS } from "@/data/site";
import { ChevronDown } from "lucide-react";

type ProgramSlot = {
  time: string;
  label: string;
  speaker?: string;
  online?: boolean;
  title?: string;
  papers?: string[];
  panelists?: string[];
  moderator?: string;
};

const affiliations = new Map([...NEURIPS_SPEAKERS, ...ORGANIZERS].map(p => [p.name, p.affil]));
const authors = new Map(ACCEPTED_TALKS.map(talk => [talk.title, talk.authors]));
const formatClass = "font-mono text-xs uppercase tracking-wider text-muted-foreground";
const titleClass = "mt-1 text-xl font-bold leading-tight";
const creditClass = "mt-1 text-sm text-muted-foreground";

function SlotContent({ slot }: { slot: ProgramSlot }) {
  const moderatorCredit = slot.moderator && (
    <p className={creditClass}>Moderated by <strong>{slot.moderator}</strong> · {affiliations.get(slot.moderator)}</p>
  );
  if (slot.panelists) {
    return (
      <>
        <p className={formatClass}>{slot.label}</p>
        <ul className="mt-2 grid gap-3 sm:grid-cols-2">
          {slot.panelists.map(name => (
            <li key={name}>
              <p className="font-bold">{name}</p>
              <p className={creditClass}>{affiliations.get(name)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4">{moderatorCredit}</div>
      </>
    );
  }

  const headline = slot.speaker ?? slot.title;
  if (!headline) return <strong>{slot.label}</strong>;

  return (
    <>
      <p className={formatClass}>{slot.label}{slot.online && " · Online"}</p>
      <p className={titleClass}>{headline}</p>
      {slot.speaker && <p className={creditClass}>{affiliations.get(slot.speaker)}</p>}
      {moderatorCredit}
      {slot.papers && (
        <ul className="mt-3 space-y-3 border-l border-line pl-4">
          {slot.papers.map(paper => (
            <li key={paper}>
              <p className="font-semibold leading-snug">{paper}</p>
              <p className={creditClass}>{authors.get(paper)}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function Program() {
  return (
    <section aria-labelledby="schedule-title" className="border-y border-line bg-paper py-8 md:py-12">
      <div className="mx-auto max-w-6xl px-5">
        <details className="program-disclosure">
          <summary className="program-summary">
            <h2 id="schedule-title" className="min-w-0">
              <span className="section-kicker block">Saturday, December 12, 2026</span>
              <span className="mt-2 block text-section section-title">Workshop schedule</span>
              <span className="mt-2 block font-mono text-sm font-normal text-muted-foreground">08:30–18:30 · Paris time (CET)</span>
              <span className="mt-1 block text-sm font-normal text-muted-foreground">Talks in Room 243 · Palais des Congrès de Paris</span>
            </h2>
            <span className="program-toggle" aria-hidden="true"><ChevronDown size={20} /></span>
          </summary>
          <div id="schedule" className="scroll-mt-24">
            {program.map(({ heading, slots }) => (
              <div key={heading} className="mt-7">
                {heading !== "Welcome" && <h3 className="mb-2 border-l-4 border-ink pl-3 text-xl font-bold">{heading}</h3>}
                <dl className="border-t border-line">
                  {slots.map(slot => (
                    <div key={slot.time} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                      <dt className="whitespace-nowrap font-mono text-sm tabular-nums text-muted-foreground">{slot.time}</dt>
                      <dd className="min-w-0 max-w-prose">
                        <SlotContent slot={slot} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
