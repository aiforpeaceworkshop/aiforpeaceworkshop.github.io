import program from "@/data/program.json";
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
                {slots.map(({ time, label, details }) => (
                  <div key={time} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[8rem_1fr]">
                    <dt className="whitespace-nowrap font-mono text-sm tabular-nums text-muted-foreground">{time}</dt>
                    <dd className="max-w-prose">
                      <strong>{label}</strong>
                      {label.startsWith("Orals") ? (
                        <>
                          <p>{details[0]}</p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                            {details.slice(1).map(title => <li key={title}>{title}</li>)}
                          </ul>
                        </>
                      ) : details.map(detail => <p key={detail}>{detail}</p>)}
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
