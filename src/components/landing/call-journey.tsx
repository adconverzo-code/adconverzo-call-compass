import { useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { AdShowcase } from "@/components/cabinets/ad-showcase";
import { Appointment, Questions, Reminders } from "@/components/cabinets/walkthrough";
import { MapArrow } from "./doodles";
import { mechanismSteps } from "@/lib/mechanism";

export function CallJourney() {
  const [step, setStep] = useState(1);
  const [ad, setAd] = useState(0);
  const [slot, setSlot] = useState({ day: "Thursday", time: "2 PM" });
  const [confirmed, setConfirmed] = useState(false);
  function go(n: number) {
    setStep(n);
    setConfirmed(false);
    if (window.matchMedia("(max-width: 767px)").matches)
      document.getElementById("journey")?.scrollIntoView({ block: "start" });
  }
  return (
    <section id="mechanism" className="home-section">
      <h2 className="home-title">How we fill your calendar</h2>
      <p className="home-intro">Follow a homeowner from their first click to a cabinet estimate.</p>
      <div
        id="journey"
        className="mt-8 grid scroll-mt-5 items-center gap-5 md:grid-cols-[1fr_1.05fr] md:gap-14 lg:gap-20"
      >
        <div className="relative grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-5">
          <div
            aria-hidden
            className="absolute left-8 top-12 bottom-24 hidden border-l-2 border-dashed border-brand/60 md:block"
          />
          {mechanismSteps.map(({ n, title, body }) => (
            <button
              key={n}
              aria-pressed={step === n}
              aria-controls="example"
              onClick={() => go(n)}
              className="group relative flex cursor-pointer flex-col items-center gap-2 rounded-2xl border px-1.5 py-3 text-[.8rem] min-[360px]:text-sm font-bold hover:border-brand aria-pressed:border-brand aria-pressed:bg-secondary md:flex-row md:items-start md:gap-4 md:border-transparent md:px-4 md:py-5 md:text-left md:text-xl"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-brand bg-background font-hand text-lg font-normal text-brand-ink group-aria-pressed:bg-foreground group-aria-pressed:text-background">
                {n}
              </span>
              <span>
                {title}
                <span className="mt-1.5 hidden text-base font-normal leading-relaxed text-muted-foreground md:block">
                  {body}
                </span>
              </span>
              {step === n && (
                <MapArrow className="absolute -right-[4.3rem] top-4 hidden w-[4.75rem] text-brand lg:block" />
              )}
            </button>
          ))}
        </div>
        <div id="example" className="grid min-w-0 items-center md:min-h-[555px]">
          <p className="mb-4 text-center text-sm text-muted-foreground md:hidden">
            {mechanismSteps[step - 1]?.body}
          </p>
          {step === 1 ? (
            <AdShowcase index={ad} change={setAd} copy={false} quote={() => go(2)} />
          ) : (
            <div className="paper-panel rounded-3xl border p-5 shadow-lg shadow-foreground/5 sm:p-7">
              <div className="mb-4 flex items-center justify-between border-b pb-4">
                <span className="cab-label">Example · Step {step} of 3</span>
                <button
                  className="cab-choice"
                  onClick={() => (confirmed ? setConfirmed(false) : go(step - 1))}
                >
                  <ArrowLeft size={15} />
                  Back
                </button>
              </div>
              {step === 2 ? (
                <Questions next={() => go(3)} />
              ) : confirmed ? (
                <>
                  <Reminders slot={slot} />
                  <button
                    className="cab-next"
                    onClick={() => {
                      setAd(0);
                      go(1);
                    }}
                  >
                    <RotateCcw size={16} />
                    Back to the ad
                  </button>
                </>
              ) : (
                <Appointment slot={slot} setSlot={setSlot} next={() => setConfirmed(true)} />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
