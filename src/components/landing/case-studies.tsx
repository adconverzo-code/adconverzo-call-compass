import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ArrowUpRight } from "lucide-react";
import { Underline } from "./doodles";
import { clientPortraits } from "@/lib/client-portraits";

type Study = {
  slug: string;
  name: string;
  company: string;
  industry: string;
  place: string;
  period: string;
  headline: string;
  headlineLabel: string;
  constraint: string;
  decision: string;
  result: string;
  numbers: [string, string][];
  lesson: string;
};

const studies: Study[] = [
  {
    slug: "brad-robinson",
    name: "Brad Robinson",
    company: "The Complete Athlete",
    industry: "Sports coaching",
    place: "Canada and US",
    period: "Quarterly report",
    headline: "220+",
    headlineLabel: "qualified calls per quarter",
    constraint:
      "Parents and athletes needed to understand the value of mental-performance coaching before booking.",
    decision:
      "Lead with education and founder stories, add a qualifying step, then retarget viewers with testimonials.",
    result:
      "More than 220 qualified calls per quarter at $47 per booked call, with a 28% close rate.",
    numbers: [
      ["$47", "per booked call"],
      ["220+", "qualified calls / quarter"],
      ["28%", "close rate"],
    ],
    lesson: "Founder-led education makes an unfamiliar service easy to say yes to.",
  },
  {
    slug: "cj-edgington",
    name: "CJ Edgington",
    company: "RIDD Pest Control",
    industry: "Pest control",
    place: "Utah and southeastern US",
    period: "Campaign report",
    headline: "300+",
    headlineLabel: "new customers",
    constraint:
      "The company needed a paid channel that could support recurring customer economics.",
    decision:
      "Join video creative, paid media and lead follow-up, and judge by customers and revenue, not form fills.",
    result:
      "More than 300 customers, over $300,000 in annual recurring revenue and leads around $15.",
    numbers: [
      ["~$15", "cost per lead"],
      ["300+", "customers"],
      ["$300k+", "annual recurring revenue"],
    ],
    lesson: "Measure customers, not leads, and recurring value pays for itself.",
  },
  {
    slug: "jared-schmitt",
    name: "Jared Schmitt",
    company: "Seaglass Dental Care",
    industry: "Dental practice",
    place: "North Palm Beach, Florida",
    period: "Three months",
    headline: "161",
    headlineLabel: "new-patient leads in 3 months",
    constraint:
      "The practice needed affordable new-patient demand without making prohibited clinical claims.",
    decision:
      "Educational video, a qualifying question, lead forms, booking-page redirects and automated reminders.",
    result: "$4,913 spend, 161 leads at $22.73 each, 73,332 people reached and a 6% schedule rate.",
    numbers: [
      ["$22.73", "cost per lead"],
      ["161", "Meta leads"],
      ["73k", "people reached"],
    ],
    lesson: "Compliant education plus a direct booking path beats a generic offer.",
  },
  {
    slug: "joseph-barclay",
    name: "Joseph Barclay",
    company: "Barefoot Mosquito & Pest Control",
    industry: "Pest + mosquito",
    place: "United States",
    period: "Campaign report",
    headline: "~$250",
    headlineLabel: "to win an $800 customer",
    constraint: "Acquisition cost had to make sense against recurring customer value.",
    decision:
      "Align ad delivery, lead handling and sales feedback around the value of an acquired customer.",
    result: "$28,000 in ad spend, customers acquired near $250 each, worth about $800 on average.",
    numbers: [
      ["$28k", "ad spend"],
      ["~$250", "per customer"],
      ["~$800", "customer value"],
    ],
    lesson: "Customer economics set the budget, not a cost-per-lead target.",
  },
  {
    slug: "nicolas-r",
    name: "Nicolas R.",
    company: "JJ Shades",
    industry: "Window shades",
    place: "Florida, US",
    period: "Campaign report",
    headline: "25x",
    headlineLabel: "booked jobs vs ad spend",
    constraint: "The sales team could close, but uneven opportunity volume made revenue swing.",
    decision: "Direct-response creative, rapid follow-up and optimising for lead quality.",
    result: "$2,000 in ad spend turned into more than $50,000 in booked jobs.",
    numbers: [
      ["$2,000", "ad spend"],
      ["$50k+", "booked jobs"],
      ["25x", "return on spend"],
    ],
    lesson: "When sales already works, ads should bring a steady flow of good calls.",
  },
  {
    slug: "rick-love",
    name: "Rick Love",
    company: "Rick Love ICA System",
    industry: "Insurance coaching",
    place: "United States",
    period: "23 Jun – 8 Aug",
    headline: "113",
    headlineLabel: "booked appointments",
    constraint:
      "A $2,000 offer needed enough calls to scale without relying on one audience or one ad.",
    decision:
      "Test several scripts and audiences, join lead and appointment tracking, and move budget to the winners.",
    result:
      "916 website leads at $5.60 each and 113 appointments, about $45 of ad spend per booking.",
    numbers: [
      ["$5,130", "Meta spend"],
      ["916", "website leads"],
      ["$45.43", "per booking"],
    ],
    lesson: "Judge a creative by the sales calls it creates.",
  },
  {
    slug: "spencer-freiman",
    name: "Spencer Freiman",
    company: "Outdoor Lighting Concepts",
    industry: "Outdoor lighting",
    place: "South Florida, US",
    period: "Campaign report",
    headline: "$100k+",
    headlineLabel: "in booked work",
    constraint: "Limited inbound demand capped a premium, high-margin service.",
    decision: "Sharpen positioning, target local homeowners and optimise around booked work.",
    result: "$4,233 in ad spend brought more than $100,000 in booked work.",
    numbers: [
      ["$4,233", "ad spend"],
      ["$100k+", "booked work"],
      ["23.6x", "return on spend"],
    ],
    lesson: "Premium services can afford pricier leads when the jobs are big.",
  },
  {
    slug: "niall-vallely",
    name: "Dr Niall Vallely",
    company: "3Dental",
    industry: "Dental group",
    place: "Ireland, four clinics",
    period: "Jun–Aug vs Jan–Apr 2026",
    headline: "+273%",
    headlineLabel: "booked consultations",
    constraint:
      "The team saw enquiries and cost per lead, but not which enquiries became consultations.",
    decision:
      "Join spend, enquiry and booking data, shorten the form, split treatments and budget around clinic capacity.",
    result:
      "Booked consultations up 273%, cost per booking down 37%, enquiry-to-booking from 9.1% to 17%.",
    numbers: [
      ["-37%", "cost per booking"],
      ["9.1→17%", "enquiry to booking"],
      ["+273%", "consultations"],
    ],
    lesson: "What matters is how many enquiries become real conversations.",
  },
];

export function CaseStudies() {
  const [open, setOpen] = useState<Study | null>(null);
  return (
    <>
      <div className="mt-9 grid gap-x-12 md:grid-cols-2">
        {studies.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setOpen(s)}
            className="group flex min-w-0 cursor-pointer items-center gap-4 border-t py-5 text-left sm:gap-5"
          >
            <img
              src={clientPortraits[s.slug]}
              alt=""
              loading="lazy"
              width={76}
              height={76}
              className="size-16 shrink-0 rounded-full object-cover sm:size-20"
            />
            <span className="min-w-0 grow">
              <span className="block text-[.95rem] font-extrabold group-hover:text-brand-ink sm:text-lg">
                {s.headline} {s.headlineLabel}
              </span>
              <span className="mt-1.5 block text-sm text-muted-foreground">
                {s.name} · {s.company}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              size={20}
              className="shrink-0 text-brand-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border bg-background p-0 text-foreground sm:rounded-3xl">
          {open && (
            <div>
              <div className="paper-panel grid gap-6 border-b border-border bg-surface p-6 sm:grid-cols-[160px_minmax(0,1fr)] sm:p-8">
                <img
                  src={clientPortraits[open.slug]}
                  alt={open.name}
                  width={160}
                  height={160}
                  className="h-24 w-24 rounded-2xl object-cover sm:h-40 sm:w-40"
                />
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {open.industry} · case study
                  </p>
                  <DialogTitle className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {open.company}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-muted-foreground">
                    {open.name} · {open.place} · {open.period}
                  </DialogDescription>
                  <p className="mt-4 text-4xl font-extrabold">
                    <span className="relative inline-block">
                      {open.headline}
                      <Underline className="absolute -bottom-2 left-0 h-3 w-full text-brand" />
                    </span>
                  </p>
                  <p className="mt-2 font-hand text-lg text-brand-ink">{open.headlineLabel}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="relative space-y-5">
                  <div className="absolute bottom-6 left-[19px] top-6 w-px border-l-2 border-dashed border-brand/40" />
                  {(
                    [
                      ["The problem", open.constraint],
                      ["What we did", open.decision],
                      ["What happened", open.result],
                    ] as const
                  ).map(([t, b], i) => (
                    <div key={t} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4">
                      <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand bg-background font-hand text-lg text-brand-ink">
                        {i + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold">{t}</p>
                        <p className="mt-1 text-muted-foreground">{b}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {open.numbers.map(([v, l]) => (
                    <div
                      key={l}
                      className="rounded-xl border border-border bg-surface p-3 text-center"
                    >
                      <p className="text-xl font-extrabold text-brand-ink sm:text-2xl">{v}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{l}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-center font-hand text-xl">{open.lesson}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
