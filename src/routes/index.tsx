import { createFileRoute } from "@tanstack/react-router";
import { CaseStudies } from "@/components/landing/case-studies";
import { CurvyArrow, Megaphone, Underline } from "@/components/landing/doodles";

const CALENDLY = "https://cal.com/yazdaan-khan-vg8ydj/lets-talk";
import { ArrowRight, Check, CalendarCheck, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mechanismSteps } from "@/lib/mechanism";
import { offerItems, totalOfferValue, formatOfferValue } from "@/lib/offer";

const IMG = "https://www.adconverzo.com";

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
  { src: `${IMG}/result-usd-1.webp`, title: "Commerce revenue", sub: "Shopify analytics · USD" },
  { src: `${IMG}/result-usd-2.webp`, title: "1,947 Meta leads", sub: "Lead-generation campaigns · USD" },
  { src: `${IMG}/result-usd-3.webp`, title: "Commerce scale", sub: "Shopify analytics · USD" },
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

        {/* Hero visual: calendar */}
        <div className="relative mx-auto mt-20 max-w-4xl rounded-3xl border border-border bg-surface p-6 text-left shadow-2xl sm:p-10">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-semibold">Your calendar, next week</p>
            <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-medium text-brand">● 14 new calls booked</span>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
              <div key={d} className="space-y-2">
                <p className="text-xs text-muted-foreground">{d}</p>
                {Array.from({ length: [2, 3, 2, 4, 3][i] ?? 2 }).map((_, j) => (
                  <div key={j} className="rounded-lg border border-brand/30 bg-brand/10 px-2 py-2 text-[11px] leading-tight">
                    <p className="font-semibold text-brand">{9 + j * 2}:00</p>
                    <p className="hidden text-muted-foreground sm:block">Qualified call</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="absolute -bottom-10 right-6 rotate-3 font-hand text-xl text-brand">↑ this could be you</p>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="mx-auto max-w-6xl px-6 pb-20 pt-12">
        <Label n="02">real results</Label>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-normal sm:text-5xl">Real campaigns. Real numbers.</h2>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[["$500K+", "ad spend managed"], ["1,200+", "creatives tested"], ["$4.7M+", "revenue generated"], ["1,947", "Meta leads in one account"]].map(([v, l]) => (
            <div key={l}>
              <p className="relative inline-block text-4xl font-extrabold">{v}<Underline className="absolute -bottom-2 left-0 h-3 w-full text-brand" /></p>
              <p className="mt-3 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {results.map((r) => (
            <figure key={r.title} className="overflow-hidden rounded-2xl border border-border bg-surface">
              <img src={r.src} alt={`${r.title} performance dashboard`} loading="lazy" width={800} height={500} className="aspect-[16/10] w-full object-cover object-top" />
              <figcaption className="p-4"><p className="font-semibold">{r.title}</p><p className="text-sm text-muted-foreground">{r.sub}</p></figcaption>
            </figure>
          ))}
        </div>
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
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="border-t-2 border-destructive/70 pt-6">
            <p className="font-hand text-2xl text-muted-foreground">the expensive dead end</p>
            <p className="mt-4 text-2xl font-bold line-through decoration-destructive">“Great reach this month!”</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground"><span>48,000 impressions</span><ArrowRight className="h-4 w-4 shrink-0" /><span>3 tire-kickers</span><ArrowRight className="h-4 w-4 shrink-0" /><span className="font-bold text-destructive">0 calls</span></div>
            <p className="mt-6 leading-relaxed text-muted-foreground">Leads don’t pick up. Price shoppers disappear. You pay for activity, not opportunity.</p>
          </div>
          <div className="relative border-t-2 border-brand pt-6">
            <p className="font-hand text-2xl text-brand">the connected alternative</p>
            <p className="mt-4 text-2xl font-bold">“New call booked: 2:30 PM”</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm"><span>Clear offer</span><ArrowRight className="h-4 w-4 shrink-0 text-brand" /><span>Qualified buyer</span><ArrowRight className="h-4 w-4 shrink-0 text-brand" /><CalendarCheck className="h-5 w-5 shrink-0 text-brand" /></div>
            <p className="mt-6 leading-relaxed text-muted-foreground">One system takes the right people from first click to a real conversation. Qualified, on budget, ready to talk.</p>
            <p className="mt-5 -rotate-2 font-hand text-xl text-brand">not more clicks. better conversations.</p>
          </div>
        </div>
      </section>

      {/* Mechanism */}
      <section id="mechanism" className="bg-surface py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Label n="05">the mechanism</Label>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-5xl">The Mechanism (How It Works in 3 Steps)</h2>
          <p className="mt-6 font-hand text-2xl text-brand">We do the work. You take the calls.</p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {mechanismSteps.map((step) => (
              <article key={step.n} className="relative min-w-0 border-t border-brand/40 pt-6">
                <div className="flex items-center justify-between"><span className="font-hand text-4xl text-brand">0{step.n}</span><step.icon className="h-8 w-8 text-brand" aria-hidden /></div>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {step.tags.map((tag, i) => <span key={tag} className="inline-flex items-center gap-2 text-xs font-medium text-brand">{i > 0 && <ArrowRight className="h-3 w-3" aria-hidden />}{tag}</span>)}
                </div>
                <p className="mt-6 -rotate-2 font-hand text-lg">{step.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core offer */}
      <section id="offer" className="mx-auto max-w-5xl px-6 py-24">
        <Label n="06">core offer + bonuses</Label>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-5xl">Everything between a click and a qualified call.</h2>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">No disconnected suppliers. No missing pieces. Your ads, page, creative and tracking work toward the same outcome.</p>
        <div className="mt-10 flex items-end justify-between gap-4 border-b border-border pb-4 text-xs uppercase tracking-widest text-muted-foreground"><span>What you get / what it solves</span><span className="shrink-0 text-right">Estimated value*</span></div>
        <div className="divide-y divide-border">
          {offerItems.map((item) => (
            <article key={item.title} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 py-6 sm:gap-x-8">
              <div className="min-w-0">
                <div className="flex items-start gap-3">{item.bonus ? <Gift className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden /> : <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />}<h3 className="text-lg font-bold">{item.bonus && <span className="font-hand text-brand">Bonus · </span>}{item.title}</h3></div>
                <p className="mt-2 pl-8 leading-relaxed text-muted-foreground">{item.problem}</p>
                <p className="mt-2 pl-8 text-sm text-foreground/80">{item.deliverable}</p>
              </div>
              <p className="pt-1 text-lg font-bold text-brand sm:text-2xl">{formatOfferValue(item.value)}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t-2 border-brand/50 pt-6"><p className="font-hand text-2xl">Total estimated package value*</p><p className="text-3xl font-extrabold text-brand">{formatOfferValue(totalOfferValue)}</p></div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">*Illustrative USD estimates for the combined package, not a quoted fee or verified standalone prices. Your scope and terms are agreed before we start. Ad spend is separate.</p>
        <div className="mt-14 border-y border-brand/40 py-10 text-center">
          <p className="font-hand text-2xl text-brand">the value is clear. the risk stays low.</p>
          <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">Only pay if you get <span className="relative inline-block">results.<Underline className="absolute -bottom-2 left-0 h-3 w-full text-brand" /></span></h3>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">We agree on what a qualified call is up front. If those calls don’t land on your calendar, you don’t pay our fee. No calls? No fee.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
        <Label n="07">faq</Label>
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
