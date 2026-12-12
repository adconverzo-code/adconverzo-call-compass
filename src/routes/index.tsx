import { createFileRoute } from "@tanstack/react-router";
import { CaseStudies } from "@/components/landing/case-studies";
import { CurvyArrow, Megaphone, Underline, SketchFrame, MapArrow, LoopArrow } from "@/components/landing/doodles";

const CALENDLY = "https://cal.com/yazdaan-khan-vg8ydj/lets-talk";
import { ArrowRight, Check, X, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mechanismSteps } from "@/lib/mechanism";

import proof1 from "@/assets/campaign-proof-1.jpg.asset.json";
import proof2 from "@/assets/campaign-proof-2.jpg.asset.json";
import proof3 from "@/assets/campaign-proof-3.jpg.asset.json";
import proof4 from "@/assets/campaign-proof-4.jpg.asset.json";
import proof5 from "@/assets/campaign-proof-5.jpg.asset.json";
import proof6 from "@/assets/campaign-proof-6.jpg.asset.json";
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

const results = [
  { src: proof1.url, stat: "155", title: "booked appointments", sub: "One clinic account · May 2026 · $23,789 spend" },
  { src: proof2.url, stat: "29", title: "appointments in 10 days", sub: "September 2025 · $90.23 per booking" },
  { src: proof3.url, stat: "42", title: "appointments at $27 each", sub: "Two weeks · October 2025 · $1,133.90 spend" },
  { src: proof4.url, stat: "89", title: "appointments", sub: "Nov – Dec 2025 · $137.12 each" },
  { src: proof5.url, stat: "82", title: "appointments", sub: "Jan – Feb 2026 · $153.31 each" },
  { src: proof6.url, stat: "54", title: "appointments", sub: "August 2025 · $105.46 each" },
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
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center sm:pt-32">
        <p className="mb-6 font-hand text-xl text-brand">adconverzo</p>
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-normal sm:text-6xl">
          We'll help you book{" "}
          <span className="relative inline-block">
            50+ qualified calls
            <Underline className="absolute -bottom-2 left-0 h-4 w-full text-brand" />
          </span>{" "}
          every month through paid ads.
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Most businesses run ads that bring clicks, not customers. We build the ads, the page and the booking flow as one system, so real buyers land on your calendar.
        </p>
        <div className="relative mt-10 flex flex-col items-center">
          <Megaphone className="absolute -left-4 -top-6 hidden h-36 w-36 -rotate-12 text-foreground lg:block" />
          <Button asChild className="h-auto rounded-full px-8 py-4 text-base font-semibold transition hover:-translate-y-0.5">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noreferrer"
          >
            Get my free breakdown
          </a>
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">Free doc for your business. No commitment.</p>
          <div className="pointer-events-none mt-6 flex items-start gap-2 sm:absolute sm:-right-2 sm:top-0 sm:mt-0 lg:right-0">
            <CurvyArrow className="h-12 w-24 text-foreground" />
            <p className="-rotate-6 text-left font-hand text-2xl leading-tight text-foreground">only pay if you<br />get results</p>
          </div>
        </div>

        {/* Illustrative monthly calendar */}
        <div className="relative left-1/2 mt-20 w-[calc(100vw_-_2rem)] max-w-[56rem] -translate-x-1/2 text-left">
          <div id="hero-calendar" className="month-calendar overflow-hidden rounded-lg border border-calendar-line bg-calendar text-calendar-ink shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
              <div className="flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-calendar-blue-ink text-lg font-bold text-calendar">31</div><div><p className="text-xs text-calendar-muted">Your calendar, next month</p><p className="text-lg font-semibold">{calendarMonth}</p></div></div>
              <span className="rounded-full bg-calendar-green px-3 py-2 text-xs font-semibold text-calendar-green-ink">● {monthlyCallCount} calls booked</span>
            </div>
            <div className="grid grid-cols-7 border-t border-calendar-line">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <p key={day} className="py-3 text-center text-[10px] font-medium uppercase text-calendar-muted sm:text-xs">{day}</p>)}
              {monthCells.map((cell, index) => <div key={index} className="month-day min-w-0 border-t border-r border-calendar-line px-0.5 py-2 last:border-r-0 sm:px-1.5">
                {cell && <><p className="mb-1 text-center text-xs text-calendar-muted">{cell.day}</p><div className="space-y-0.5">{cell.calls.map((call, i) => <div key={i} data-calendar-call className={`flex items-center gap-1 overflow-hidden rounded-sm px-1 py-0.5 text-[9px] leading-tight sm:text-[10px] ${i === 1 ? "bg-calendar-green text-calendar-green-ink" : "bg-calendar-blue text-calendar-blue-ink"}`}><span className="shrink-0 font-semibold">{call.time}</span><span className="hidden min-w-0 truncate sm:block">{call.name}</span><span className="sr-only"> {call.label}</span></div>)}</div></>}
              </div>)}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-calendar-line px-4 py-3 text-[10px] text-calendar-muted"><span>Qualified calls · monthly view</span><span>Illustrative month</span></div>
          </div>
          <p className="absolute -bottom-10 right-6 rotate-3 font-hand text-xl text-brand">↑ this could be you</p>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="mx-auto max-w-6xl px-6 pb-20 pt-12">
        <Label n="02">real results</Label>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-normal sm:text-5xl">Real campaigns. Real bookings.</h2>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[["$500K+", "ad spend managed"], ["1,200+", "creatives tested"], ["$4.7M+", "revenue generated"], ["1,947", "Meta leads in one account"]].map(([v, l]) => (
            <div key={l}>
              <p className="relative inline-block text-4xl font-extrabold">{v}<Underline className="absolute -bottom-2 left-0 h-3 w-full text-brand" /></p>
              <p className="mt-3 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 font-hand text-2xl text-brand">Real bookings, straight from Meta Ads Manager ↓</p>
        <div className="mt-8 columns-1 gap-8 sm:columns-2 lg:columns-3">
          {results.map((r, i) => (
            <figure key={r.stat} className={`mb-10 break-inside-avoid ${i % 2 ? "rotate-1" : "-rotate-1"} transition-transform hover:rotate-0`}>
              <div className="rounded-xl bg-calendar p-2 shadow-2xl"><img src={r.src} alt={`Meta Ads Manager showing ${r.stat} ${r.title}`} loading="lazy" className="w-full rounded-md" /></div>
              <figcaption className="mt-5 px-1">
                <p className="text-2xl font-extrabold"><span className="relative inline-block text-4xl">{r.stat}<Underline className="absolute -bottom-2 left-0 h-3 w-full text-brand" /></span> {r.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{r.sub}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Campaigns run together with our partner agency, IGX Marketing.</p>
      </section>

      {/* People */}
      <section id="client-stories" className="border-y border-border py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <div><Label n="03">client stories</Label><h2 className="mt-3 text-3xl font-extrabold tracking-normal sm:text-4xl">People behind the results</h2></div>
            <p className="hidden rotate-2 font-hand text-xl text-brand sm:block">★★★★★ real clients</p>
          </div>
          <CaseStudies />
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="mx-auto max-w-5xl px-6 py-24">
        <Label n="04">the problem</Label>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-5xl">Stop paying for clicks that never call.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">A report full of reach doesn’t fill your calendar. When the ad, the page and the follow-up don’t connect, good prospects disappear between the clicks.</p>
        <div className="mt-12 grid items-stretch gap-10 md:grid-cols-2">
          <article className="sketch-panel">
            <SketchFrame className="sketch-outline text-muted-foreground/60" />
            <div className="flex items-center gap-3"><X className="h-7 w-7 shrink-0 text-destructive" aria-hidden /><p className="-rotate-2 font-hand text-2xl">what’s going wrong</p></div>
            <h3 className="mt-6 text-2xl font-bold">Clicks look good.<br />Your calendar doesn’t.</h3>
            <div className="mt-7 space-y-4">
              {["An ad that attracts everyone", "A page that sends them nowhere", "Leads that never pick up"].map((line) => <p key={line} className="flex gap-3 text-muted-foreground"><X className="mt-1 h-4 w-4 shrink-0 text-destructive" aria-hidden />{line}</p>)}
            </div>
            <div className="mt-8 border-t border-dashed border-border pt-5"><p className="font-hand text-lg text-muted-foreground">48,000 impressions → 3 tire-kickers →</p><p className="mt-2 text-3xl font-extrabold text-destructive">0 calls.</p></div>
            <p className="mt-5 -rotate-2 font-hand text-xl text-muted-foreground">busy reports. empty calendar.</p>
          </article>
          <article className="sketch-panel">
            <SketchFrame className="sketch-outline text-brand" />
            <div className="flex items-center gap-3"><Check className="h-7 w-7 shrink-0 text-brand" aria-hidden /><p className="rotate-1 font-hand text-2xl text-brand">what we make right</p></div>
            <h3 className="mt-6 text-2xl font-bold">The right buyer.<br />A real conversation.</h3>
            <div className="mt-7 space-y-4">
              {["An offer your ideal buyer wants", "A page that qualifies and books", "Follow-up that keeps them moving"].map((line) => <p key={line} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />{line}</p>)}
            </div>
            <div className="mt-8 border-t border-dashed border-brand/40 pt-5"><p className="font-hand text-lg text-brand">Clear offer → qualified buyer →</p><p className="mt-2 flex items-center gap-3 text-2xl font-bold"><CalendarCheck className="h-7 w-7 shrink-0 text-brand" aria-hidden />New call booked.</p></div>
            <p className="mt-5 rotate-1 font-hand text-xl text-brand">not more clicks. better conversations.</p>
          </article>
        </div>
      </section>

      {/* Mechanism */}
      <section id="mechanism" className="bg-surface py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Label n="05">the mechanism</Label>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-5xl">The Mechanism (How It Works in 3 Steps)</h2>
          <p className="mt-6 font-hand text-2xl text-brand">We do the work. You take the calls.</p>
          <div className="mechanism-map mt-14">
            {mechanismSteps.map((step) => (
              <article key={step.n} className="map-node">
                <div className="sketch-panel h-full">
                  <SketchFrame className="sketch-outline text-brand/70" />
                  <div className="flex items-center justify-between"><span className="font-hand text-4xl text-brand">0{step.n}</span><step.icon className="h-9 w-9 text-brand" strokeWidth={1.5} aria-hidden /></div>
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {step.tags.map((tag, i) => <span key={tag} className="inline-flex items-center gap-2 font-hand text-base text-brand">{i > 0 && <ArrowRight className="h-3 w-3" aria-hidden />}{tag}</span>)}
                  </div>
                  <p className="mt-6 -rotate-2 font-hand text-lg">{step.note}</p>
                </div>
                {step.n < 3 && <MapArrow className="map-connector text-brand" />}
              </article>
            ))}
            <div className="map-loop text-brand/70"><LoopArrow className="h-full w-full" /><p className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap bg-background px-4 font-hand text-xl text-brand">learn → improve → repeat</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
        <Label n="06">faq</Label>
        <h2 className="mt-3 text-3xl font-extrabold tracking-normal sm:text-4xl">Before we work together</h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                {q}<span className="shrink-0 text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Live booking calendar */}
      <section id="booking" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 text-center"><p className="font-hand text-2xl text-brand">let’s find your next 50 calls</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Get your free business breakdown.</h2></div>
        <div className="overflow-hidden rounded-lg border border-border bg-calendar"><iframe title="Book your free breakdown with Yazdaan Khan" src={`${CALENDLY}?embed=true&theme=light&layout=month_view`} className="booking-calendar" loading="lazy" allow="payment" /></div>
        <p className="mt-4 text-center text-sm text-muted-foreground"><a href={CALENDLY} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand">Open calendar in a new tab ↗</a></p>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <p className="font-hand text-xl text-foreground">adconverzo</p>
          <div className="flex gap-6">
            <a href="mailto:info@adconverzo.com" className="hover:text-brand">info@adconverzo.com</a>
            <a href="https://wa.me/918591882553" target="_blank" rel="noreferrer" className="hover:text-brand">WhatsApp</a>
          </div>
          <p>© {2026} AdConverzo</p>
        </div>
      </footer>
    </main>
  );
}
