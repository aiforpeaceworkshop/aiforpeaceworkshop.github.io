import program from "@/data/program.json";
import { SectionHeading } from "./SectionHeading";

export function Program() {
  return (
    <section id="schedule" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Saturday, December 12, 2026" title="Workshop schedule">
          All times are local to Paris (CET).
        </SectionHeading>
        {program.map(({ heading, slots }) => (
          <div key={heading} className="mb-8">
            {heading !== "Welcome" && <h3 className="mb-3 text-xl font-bold">{heading}</h3>}
            <dl className="border-t border-line">
              {slots.map(({ time, label, details }) => (
                <div key={time} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[8rem_1fr]">
                  <dt className="font-mono tabular-nums">{time}</dt>
                  <dd>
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
    </section>
  );
}
