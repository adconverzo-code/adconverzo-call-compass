import { createFileRoute, Link } from "@tanstack/react-router";
import { CaseStudies } from "@/components/landing/case-studies";
import { BookingSection } from "@/components/landing/booking-embed";
import { CurvyArrow, Megaphone, Underline, SketchFrame, MapArrow, LoopArrow } from "@/components/landing/doodles";

import { CALENDLY } from "@/lib/booking";
import { ArrowRight, Check, X, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mechanismSteps } from "@/lib/mechanism";

const proof1 = "/images/campaign-proof-1.jpg";
const proof2 = "/images/campaign-proof-2.jpg";
const proof3 = "/images/campaign-proof-3.jpg";
const proof4 = "/images/campaign-proof-4.jpg";
const proof5 = "/images/campaign-proof-5.jpg";
const proof6 = "/images/campaign-proof-6.jpg";
import { calendarMonth, monthCells, monthlyCallCount } from "@/lib/month-calendar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AdConverzo — 50+ qualified calls every month from paid ads" },
      { name: "description", content: "We help you book 50+ qualified sales calls every month through paid ads. Only pay if you get results." },
      { property: "og:title", content: "AdConverzo — 50+ qualified calls every month" },
      { property: "og:description", content: "Paid ads that book qualified calls. Only pay if you get results." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const proofSizes = [[1290, 1761], [1284, 1183], [903, 622], [1290, 1792], [1290, 1754], [1024, 999]] as const;

const results = [
  { src: proof1, stat: "155", title: "booked appointments", sub: "One clinic account · May 2026 · $23,789 spend" },
  { src: proof2, stat: "29", title: "appointments in 10 days", sub: "September 2025 · $90.23 per booking" },
  { src: proof3, stat: "42", title: "appointments at $27 each", sub: "Two weeks · October 2025 · $1,133.90 spend" },
  { src: proof4, stat: "89", title: "appointments", sub: "Nov – Dec 2025 · $137.12 each" },
  { src: proof5, stat: "82", title: "appointments", sub: "Jan – Feb 2026 · $153.31 each" },
  { src: proof6, stat: "54", title: "appointments", sub: "August 2025 · $105.46 each" },
];


const faqs = [
  ["What does “only pay if you get results” mean?", "We agree on what a qualified call is before we start. If those calls don't land on your calendar, you don't pay our fee."],
  ["Who do you work with?", "Brands with a proven offer and room to grow: dentists, home services, real estate, high-ticket services and ecommerce."],
  ["What do you manage?", "Strategy, creative, campaigns, landing pages and tracking. One team for the whole system."],
  ["What's in the free breakdown doc?", "Where your funnel loses people today, what we'd fix first, and how many calls we expect it to bring."],
  ["How fast will I see calls?", "Most clients see the first qualified calls within 2 weeks of launch."],
];

function Label({ n, children }: { n: string; children: string }) {
  return <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{n} · {children}</p>;
}

function Index() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-10 text-center [container-type:inline-size] sm:px-8 sm:py-28 lg:px-12 lg:pb-24 lg:pt-16 xl:px-16 xl:pt-20">
        <h1 className="mx-auto max-w-6xl text-[7cqw] font-extrabold leading-[1.2] tracking-[-0.045em] sm:text-[clamp(1rem,5.2cqw,3.75rem)] sm:leading-[1.15] sm:tracking-tight lg:tracking-normal">
          <span className="block whitespace-nowrap">We'll help you book</span>
          <span className="relative inline-block whitespace-nowrap">
            50+ qualified calls every month
            <Underline className="absolute -bottom-1 left-0 h-2 w-full text-brand sm:-bottom-2 sm:h-4" />
          </span>
          <span className="block whitespace-nowrap">through paid ads</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:mt-10 sm:text-2xl lg:mt-8">
          A system that books qualified calls on autopilot.
        </p>
        <div className="relative mx-auto mt-8 flex max-w-none flex-col items-center sm:mt-14 lg:mt-10 lg:max-w-3xl">
          <Megaphone className="absolute left-16 top-1/2 hidden h-24 w-24 -translate-y-1/2 -rotate-12 text-brand lg:block" />
          <Button asChild className="btn-lg w-full shadow-lg shadow-foreground/15 hover:bg-brand-ink sm:w-auto">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noreferrer"
          >
            Get my free breakdown
          </a>
          </Button>
          <div className="pointer-events-none mt-6 flex items-start gap-2 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:gap-1 [&>svg]:lg:w-14 [&>p]:lg:text-2xl">
            <CurvyArrow className="h-12 w-24 text-brand" />
            <p className="-rotate-6 text-left font-hand text-2xl sm:text-3xl leading-tight text-brand-ink">only pay if you<br />get results</p>
          </div>
        </div>

        {/* Illustrative monthly calendar */}
        <div className="relative left-1/2 mt-12 w-[calc(100vw_-_2rem)] max-w-[56rem] -translate-x-1/2 text-left sm:mt-20 lg:mt-14">
          <div id="hero-calendar" className="month-calendar overflow-hidden rounded-lg border border-calendar-line bg-calendar text-calendar-ink shadow-xl shadow-foreground/10">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
              <div className="flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-calendar-blue-ink text-lg font-bold text-calendar">31</div><div><p className="text-xs text-calendar-muted">Your calendar, next month</p><p className="text-lg font-semibold">{calendarMonth}</p></div></div>
              <span className="rounded-full bg-calendar-green px-3 py-2 text-xs font-semibold text-calendar-green-ink">● {monthlyCallCount} calls booked</span>
            </div>
            <div className="grid grid-cols-7 border-t border-calendar-line">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <p key={day} className="py-3 text-center text-[10px] font-medium uppercase text-calendar-muted sm:text-xs">{day}</p>)}
              {monthCells.map((cell, index) => <div key={index} className="month-day min-w-0 border-t border-r border-calendar-line px-0.5 py-2 last:border-r-0 sm:px-1.5">
                {cell && <><p className="mb-1 text-center text-xs text-calendar-muted">{cell.day}</p><div className="space-y-0.5">{cell.calls.map((call, i) => <div key={i} data-calendar-call className={`flex items-center justify-center overflow-hidden rounded-sm px-px py-0.5 text-[9px] leading-tight sm:justify-start sm:gap-1 sm:px-1 sm:text-[10px] ${i === 1 ? "bg-calendar-green text-calendar-green-ink" : "bg-calendar-blue text-calendar-blue-ink"}`}><span className="shrink-0 font-semibold tabular-nums">{call.time}</span><span className="hidden min-w-0 truncate sm:block">{call.name}</span><span className="sr-only"> {call.label}</span></div>)}</div></>}
              </div>)}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-calendar-line px-4 py-3 text-[10px] text-calendar-muted"><span>Qualified calls · monthly view</span><span>Illustrative month</span></div>
          </div>
          <p className="absolute -bottom-10 right-6 rotate-3 font-hand text-xl text-brand-ink">↑ this could be you</p>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16 py-24 sm:py-32 lg:py-40">
        <Label n="02">real results</Label>
        <h2 className="mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-normal">Real campaigns. Real bookings.</h2>
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 sm:mt-20 sm:gap-12 lg:grid-cols-4">
          {[["$500K+", "ad spend managed"], ["1,200+", "creatives tested"], ["$4.7M+", "revenue generated"], ["1,947", "Meta leads in one account"]].map(([v, l]) => (
            <div key={l} className="min-w-0">
              <p className="relative inline-block whitespace-nowrap text-[clamp(1.5rem,8vw,2.5rem)] font-extrabold tracking-tight lg:text-5xl xl:text-6xl">{v}<Underline className="absolute -bottom-2 left-0 h-3 w-full text-brand sm:h-4" /></p>
              <p className="mt-3 text-sm text-muted-foreground sm:mt-4 sm:text-lg">{l}</p>
            </div>
          ))}
        </div>
        <Link to="/results" className="mt-12 inline-flex items-center gap-3 border-b border-brand pb-2 font-hand text-2xl text-brand-ink">Explore all 12 case studies <ArrowRight className="h-5 w-5" /></Link>
        <p className="mt-24 sm:mt-28 font-hand text-3xl text-brand-ink">Real bookings, straight from Dashboard ↓</p>
        <div className="mt-14 columns-1 gap-10 sm:columns-2 lg:columns-3">
          {results.map((r, i) => (
            <figure key={r.stat} className={`mb-12 break-inside-avoid ${i % 2 ? "rotate-1" : "-rotate-1"} transition-transform hover:rotate-0`}>
              <img src={r.src} alt={`Meta Ads Manager showing ${r.stat} ${r.title}`} width={proofSizes[i]?.[0]} height={proofSizes[i]?.[1]} loading="eager" fetchPriority="low" className="block h-auto w-full rounded-xl shadow-lg shadow-foreground/10 ring-1 ring-border" />
              <figcaption className="mt-8 px-2">
                <p className="text-3xl font-extrabold"><span className="relative inline-block text-5xl">{r.stat}<Underline className="absolute -bottom-2 left-0 h-4 w-full text-brand" /></span> {r.title}</p>
                <p className="mt-3 text-base text-muted-foreground">{r.sub}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* People */}
      <section id="client-stories" className="border-y border-border py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-end justify-between gap-4">
            <div><Label n="03">client stories</Label><h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-normal">People behind the results</h2></div>
            <p className="hidden rotate-2 font-hand text-2xl sm:text-3xl text-brand-ink sm:block">★★★★★ real clients</p>
          </div>
          <CaseStudies />
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16 py-24 sm:py-32 lg:py-40">
        <Label n="04">the problem</Label>
        <h2 className="mt-4 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-normal">Stop paying for clicks that never call.</h2>
        <p className="mt-8 max-w-3xl text-xl sm:text-2xl leading-relaxed text-muted-foreground">A report full of reach doesn't fill your calendar. When the ad, the page and the follow-up don't connect, good prospects disappear between the clicks.</p>
        <div className="mt-20 grid items-stretch gap-14 md:grid-cols-2 lg:gap-20">
          <article className="sketch-panel p-8 sm:p-10">
            <SketchFrame className="sketch-outline text-muted-foreground/60" />
            <div className="flex items-center gap-3"><X className="h-8 w-8 shrink-0 text-destructive" aria-hidden /><p className="-rotate-2 font-hand text-3xl">what's going wrong</p></div>
            <h3 className="mt-8 text-3xl font-bold">Clicks look good.<br />Your calendar doesn't.</h3>
            <div className="mt-10 space-y-6">
              {["An ad that attracts everyone", "A page that sends them nowhere", "Leads that never pick up"].map((line) => <p key={line} className="flex gap-4 text-muted-foreground text-lg"><X className="mt-1 h-5 w-5 shrink-0 text-destructive" aria-hidden />{line}</p>)}
            </div>
            <div className="mt-12 border-t border-dashed border-border pt-6"><p className="font-hand text-xl text-muted-foreground">48,000 impressions \u2192 3 tire-kickers \u2192</p><p className="mt-3 text-4xl font-extrabold text-destructive">0 calls.</p></div>
            <p className="mt-6 -rotate-2 font-hand text-2xl text-muted-foreground">busy reports. empty calendar.</p>
          </article>
          <article className="sketch-panel p-8 sm:p-10">
            <SketchFrame className="sketch-outline text-brand" />
            <div className="flex items-center gap-3"><Check className="h-8 w-8 shrink-0 text-brand-ink" aria-hidden /><p className="rotate-1 font-hand text-3xl text-brand-ink">what we make right</p></div>
            <h3 className="mt-8 text-3xl font-bold">The right buyer.<br />A real conversation.</h3>
            <div className="mt-10 space-y-6">
              {["An offer your ideal buyer wants", "A page that qualifies and books", "Follow-up that keeps them moving"].map((line) => <p key={line} className="flex gap-4"><Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />{line}</p>)}
            </div>
            <div className="mt-12 border-t border-dashed border-brand/40 pt-6"><p className="font-hand text-xl text-brand-ink">Clear offer \u2192 qualified buyer \u2192</p><p className="mt-3 flex items-center gap-4 text-3xl font-bold"><CalendarCheck className="h-8 w-8 shrink-0 text-brand-ink" aria-hidden />New call booked.</p></div>
            <p className="mt-6 rotate-1 font-hand text-2xl text-brand-ink">not more clicks. better conversations.</p>
          </article>
        </div>
      </section>

      {/* Mechanism */}
      <section id="mechanism" className="bg-surface py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-5xl px-6 lg:max-w-7xl lg:px-12 xl:px-16">
          <Label n="05">the mechanism</Label>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-5xl">The Mechanism (How It Works in 3 Steps)</h2>
          <p className="mt-6 font-hand text-2xl text-brand-ink">We do the work. You take the calls.</p>
          <div className="mechanism-map mt-20 lg:[&>.map-node:nth-child(2)]:mt-0! lg:[&_.map-connector]:top-1/2! lg:[&_.map-connector]:-translate-y-1/2 lg:[&_.map-connector]:transform-none!">
            {mechanismSteps.map((step) => (
              <article key={step.n} className="map-node">
                <div className="sketch-panel h-full sm:p-10">
                  <SketchFrame className="sketch-outline text-brand/70" />
                  <div className="flex items-center justify-between"><span className="font-hand text-4xl text-brand-ink">0{step.n}</span><step.icon className="h-9 w-9 text-brand-ink" strokeWidth={1.5} aria-hidden /></div>
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {step.tags.map((tag, i) => <span key={tag} className="inline-flex items-center gap-2 font-hand text-base text-brand-ink">{i > 0 && <ArrowRight className="h-3 w-3" aria-hidden />}{tag}</span>)}
                  </div>
                  <p className="mt-6 -rotate-2 font-hand text-lg">{step.note}</p>
                </div>
                {step.n < 3 && <MapArrow className="map-connector text-brand" />}
              </article>
            ))}
            <div className="map-loop text-brand/70"><LoopArrow className="h-full w-full" /><p className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap bg-background px-4 font-hand text-xl text-brand-ink">learn → improve → repeat</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-6 py-24 sm:py-32 lg:py-40">
        <Label n="06">faq</Label>
        <h2 className="mt-3 text-3xl font-extrabold tracking-normal sm:text-4xl">Before we work together</h2>
        <div className="mt-16 divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                {q}<span className="shrink-0 text-brand-ink transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Live booking calendar */}
      <section id="booking" className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="mb-16 text-center"><p className="font-hand text-2xl text-brand-ink">let’s find your next 50 calls</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Get your free business breakdown.</h2></div>
        <div className="booking-box mx-auto max-w-5xl">
          <BookingSection url={CALENDLY} />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <p className="font-hand text-xl text-foreground">adconverzo</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="mailto:info@adconverzo.com" className="hover:text-brand-ink">info@adconverzo.com</a>
            <a href="https://wa.me/918591882553" target="_blank" rel="noreferrer" className="hover:text-brand-ink">WhatsApp</a>
          </div>
          <p>© {2026} AdConverzo</p>
        </div>
      </footer>
    </main>
  );
}
