import program from "@/data/program.json";
import { NEURIPS_SPEAKERS } from "@/data/site";
import { ChevronDown } from "lucide-react";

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
                        {slot.details === undefined ? (
                          <>
                            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                              Keynote{"online" in slot && slot.online && " · Online"}
                            </p>
                            <p className="mt-1 text-xl font-bold leading-tight">{slot.speaker}</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {NEURIPS_SPEAKERS.find(person => person.name === slot.speaker)?.affil}
                            </p>
                          </>
                        ) : (
                          <>
                            <strong>{slot.label}</strong>
                            {slot.label.startsWith("Orals") ? (
                              <>
                                <p>{slot.details[0]}</p>
                                <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                                  {slot.details.slice(1).map(title => <li key={title}>{title}</li>)}
                                </ul>
                              </>
                            ) : slot.details.map(detail => <p key={detail}>{detail}</p>)}
                          </>
                        )}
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
