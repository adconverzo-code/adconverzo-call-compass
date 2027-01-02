import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Underline } from "@/components/landing/doodles";
import { Walkthrough } from "@/components/cabinets/walkthrough";
import { Workday } from "@/components/cabinets/examples";
import { Calculator } from "@/components/cabinets/calculator";

export const Route = createFileRoute("/cabinets-pitch")({
  head: () => ({
    meta: [
      { title: "Booked estimates for cabinet companies | AdConverzo" },
      {
        name: "description",
        content:
          "See how AdConverzo finds local homeowners, qualifies cabinet projects and books estimates. Try the budget calculator and see when each fee is due.",
      },
      { property: "og:title", content: "More cabinet estimates on your calendar | AdConverzo" },
      {
        property: "og:description",
        content: "Walk through a cabinet campaign from the first ad to the in-home estimate.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CabinetsPitch,
});

function CabinetsPitch() {
  return (
    <main className="cab-pitch mx-auto max-w-[1200px] bg-background px-5 text-foreground sm:px-9 lg:px-14">
      <section className="pb-12 pt-9 sm:pb-16 sm:pt-12" id="walkthrough">
        <h1 className="text-balance text-center text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight">
          How we fill your calendar
        </h1>
        <p className="mt-3 text-balance text-center text-base text-muted-foreground sm:text-lg">
          Click through each step to see exactly how it works
        </p>
        <Walkthrough />
      </section>
      <section className="cab-section">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          Your calendar and inbox
        </h2>
        <p className="mt-2 text-center font-hand text-xl text-brand-ink">Try the examples below</p>
        <Workday />
      </section>
      <section className="cab-section" id="calculator">
        <Calculator />
      </section>
      <section className="cab-section" id="pricing">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          What you pay and when
        </h2>
        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border shadow-lg shadow-foreground/5">
          <dl className="relative grid text-center sm:grid-cols-2">
            <div className="px-6 py-9 sm:px-10 sm:py-12">
              <dt className="text-lg font-bold">One-time setup fee</dt>
              <dd className="mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl">$197</dd>
              <dd className="mx-auto mt-4 max-w-xs text-balance leading-relaxed text-muted-foreground">
                Due when we start setting up your ads and calendar.
              </dd>
            </div>
            <div className="paper-panel relative bg-muted px-6 py-9 sm:px-10 sm:py-12">
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-0 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground sm:left-0 sm:top-1/2"
              >
                <ArrowRight className="size-5 rotate-90 sm:rotate-0" />
              </span>
              <dt className="text-lg font-bold">Retainer</dt>
              <dd className="mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl">$2,200</dd>
              <dd className="mx-auto mt-4 max-w-xs text-balance leading-relaxed text-muted-foreground">
                Due only after your first{" "}
                <span className="relative inline-block font-bold text-foreground">
                  15 days of appointments
                  <Underline className="absolute -bottom-1 left-0 h-2 w-full text-brand" />
                </span>
                .
              </dd>
            </div>
          </dl>
          <p className="border-t px-5 py-4 text-center text-sm text-muted-foreground">
            Your ad spend is separate from both fees.
          </p>
        </div>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-5 border-t py-9">
        <Link to="/" className="font-hand text-2xl">
          adconverzo
        </Link>
        <a
          className="text-sm text-muted-foreground hover:text-brand-ink"
          href="mailto:info@adconverzo.com"
        >
          info@adconverzo.com
        </a>
      </footer>
    </main>
  );
}
