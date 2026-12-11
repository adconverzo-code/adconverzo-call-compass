import { createFileRoute } from "@tanstack/react-router";
import { CurvyArrow, Megaphone, Phone, Sparkle, Underline } from "@/components/landing/doodles";

const CALENDLY = "https://calendly.com/adconverzo/free-breakdown";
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

const industries = ["Dentists", "Real estate", "Interior brands", "DTC", "Ecommerce", "Home services", "Pest control", "Coaching"];

const steps = [
  { n: 1, title: "Free breakdown of your business", body: "We study your offer, your numbers and your current ads, then send you a doc that shows exactly where the calls are leaking.", tags: ["offer.md", "numbers.md", "leaks.md"] },
  { n: 2, title: "We build the machine", body: "Ads, landing page and booking flow, built as one system. Tracking goes from the first click to the booked call.", tags: ["ads", "page", "calendar", "CRM"] },
  { n: 3, title: "Test creatives every week", body: "New angles, hooks and offers go live weekly. Winners get budget, losers get cut. No guessing.", tags: ["hook A", "hook B ✓", "hook C"] },
  { n: 4, title: "Qualified calls land on your calendar", body: "Pre-qualified prospects book straight in. You show up and close. You only pay when the calls come.", tags: ["Mon ✓", "Tue ✓✓", "Wed ✓", "Thu ✓✓✓"] },
];

const funnel = [
  { label: "People see your ad", value: "120,000", w: "100%" },
  { label: "Click to your page", value: "2,400", w: "78%" },
  { label: "Fill the qualifier", value: "310", w: "56%" },
  { label: "Book a call", value: "62", w: "36%" },
];

const results = [
  { src: `${IMG}/result-usd-1.webp`, title: "Commerce revenue", sub: "Shopify analytics · USD" },
  { src: `${IMG}/result-usd-2.webp`, title: "1,947 Meta leads", sub: "Lead-generation campaigns · USD" },
  { src: `${IMG}/result-usd-3.webp`, title: "Commerce scale", sub: "Shopify analytics · USD" },
];

const people = [
  ["brad-robinson", "Brad Robinson", "The Complete Athlete"],
  ["cj-edgington", "CJ Edgington", "RIDD Pest Control"],
  ["jared-schmitt", "Jared Schmitt", "Seaglass Dental Care"],
  ["joseph-barclay", "Joseph Barclay", "Barefoot Mosquito & Pest Control"],
  ["nicolas-r", "Nicolas R.", "JJ Shades"],
  ["rick-love", "Rick Love", "Rick Love ICA System"],
  ["spencer-freiman", "Spencer Freiman", "Outdoor Lighting Concepts"],
  ["niall-vallely", "Dr Niall Vallely", "3Dental"],
] as const;

const services = [
  ["Meta Ads Management", "Campaigns built to book calls, not to collect likes."],
  ["Landing Pages & Funnels", "One page, one goal: a booked call with a qualified buyer."],
  ["Ad Creative Testing", "Fresh hooks and angles every week, judged by real numbers."],
  ["Tracking & Reporting", "From click to call to closed deal, synced with Meta CAPI."],
];

const team = [
  ["Growth Strategist", "Studies the market and chooses what to test next"],
  ["Meta Media Buyer", "Runs the campaigns and moves budget to the winners"],
  ["Creative Strategist", "Writes the hooks and briefs the creatives"],
  ["CRO and Data Analyst", "Builds the pages and keeps tracking honest"],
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
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
          We'll help you book{" "}
          <span className="relative inline-block whitespace-nowrap">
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
          <a
            href={CALENDLY}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--brand)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Get my free breakdown
          </a>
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

      {/* Industries */}
      <section className="border-y border-border py-8">
        <p className="mb-5 text-center text-sm text-muted-foreground">Experience across</p>
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-12 pr-12">
            {[...industries, ...industries].map((x, i) => (
              <span key={i} className="whitespace-nowrap text-xl font-bold text-foreground/70">{x}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-3xl px-6 py-28">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Stop paying for clicks that never call.</h2>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>You know how it goes. You boost a post or hire an agency, spend a few thousand, and get a nice report full of reach and impressions.</p>
          <p>The leads that do come in don't pick up. Or they ask the price and disappear. Your calendar stays empty.</p>
          <p>It's not because ads don't work. It's because the ad, the page and the follow-up were never built as one system that books real calls.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="font-hand text-lg text-muted-foreground">before</p>
            <p className="mt-2 text-2xl font-bold line-through decoration-destructive">“Great reach this month!”</p>
            <p className="mt-2 text-sm text-muted-foreground">48,000 impressions · 3 tire-kickers · 0 calls</p>
          </div>
          <div className="rounded-2xl border border-brand/40 bg-brand/10 p-6">
            <p className="font-hand text-lg text-brand">after</p>
            <p className="mt-2 text-2xl font-bold">“New call booked: 2:30 PM”</p>
            <p className="mt-2 text-sm text-muted-foreground">Qualified, on budget, ready to talk</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-6 pb-28">
        <Label n="01">how it works</Label>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">We do the work. You take the calls.</h2>
        <div className="relative mt-14 space-y-6">
          <div className="absolute bottom-8 left-[27px] top-8 hidden w-px border-l-2 border-dashed border-brand/40 sm:block" />
          {steps.map((s) => (
            <div key={s.n} className="relative grid gap-6 sm:grid-cols-[56px_minmax(0,1fr)]">
              <div className="z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand bg-background font-hand text-2xl text-brand">{s.n}</div>
              <div className="grid gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-[minmax(0,1fr)_260px]">
                <div className="min-w-0">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.body}</p>
                </div>
                <div className="flex flex-wrap content-center gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-md border border-border bg-background/50 px-2.5 py-1 font-mono text-xs text-foreground/80">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-12 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
          {["Only pay if you get results", "First calls within 2 weeks", "One team for ads, pages and tracking", "Weekly report you can actually read"].map((x) => (
            <li key={x} className="flex items-center gap-2"><span className="text-brand">✓</span>{x}</li>
          ))}
        </ul>
      </section>

      {/* Funnel diagram */}
      <section className="bg-surface py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 md:grid-cols-2">
          <div>
            <Label n="02">the system</Label>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">From a scroll to a booked call.</h2>
            <p className="mt-6 text-lg text-muted-foreground">Every step is measured. When one leaks, we see it and fix it, before spending a dollar more.</p>
            <div className="mt-8 flex items-center gap-3">
              <Phone className="h-16 w-16 text-brand" />
              <p className="font-hand text-xl">the only number that matters →<br />booked calls</p>
            </div>
          </div>
          <div className="space-y-3">
            {funnel.map((f, i) => (
              <div key={f.label} className="mx-auto" style={{ width: f.w }}>
                <div className={`rounded-xl border px-4 py-3 text-center ${i === funnel.length - 1 ? "border-brand bg-primary text-primary-foreground" : "border-border bg-background/60"}`}>
                  <p className="text-2xl font-extrabold">{f.value}</p>
                  <p className={`text-xs ${i === funnel.length - 1 ? "" : "text-muted-foreground"}`}>{f.label}</p>
                </div>
              </div>
            ))}
            <p className="text-center text-xs text-muted-foreground">Example month · $6k ad spend</p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Label n="03">real results</Label>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Real campaigns. Real numbers.</h2>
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
      <section className="border-y border-border py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">People behind the results</h2>
            <p className="hidden rotate-2 font-hand text-xl text-brand sm:block">★★★★★ real clients</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {people.map(([slug, name, co]) => (
              <a key={slug} href={`${IMG}/results/`} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-2xl border border-border bg-surface">
                <img src={`${IMG}/people/${slug}.webp`} alt={name} loading="lazy" width={400} height={400} className="aspect-square w-full object-cover transition group-hover:scale-105" />
                <div className="p-3"><p className="text-sm font-semibold">{name}</p><p className="truncate text-xs text-muted-foreground">{co}</p></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-6 py-28">
        <Label n="04">services</Label>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">One team for your growth.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map(([t, b], i) => (
            <div key={t} className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-hand text-2xl text-brand">0{i + 1}</p>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-2">
          <img src={`${IMG}/team-growth-lab.webp`} alt="AdConverzo growth team around a performance dashboard" loading="lazy" width={800} height={600} className="w-full rounded-2xl border border-border" />
          <div>
            <Label n="05">our team</Label>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Strategy, creative, media and data.</h2>
            <ul className="mt-8 space-y-5">
              {team.map(([r, d]) => (
                <li key={r} className="flex gap-3"><Sparkle className="mt-1 h-5 w-5 shrink-0 text-brand" /><div><p className="font-semibold">{r}</p><p className="text-sm text-muted-foreground">{d}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <p className="font-hand text-2xl text-brand">our promise</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
          No calls?{" "}
          <span className="relative inline-block">No fee.<Underline className="absolute -bottom-2 left-0 h-4 w-full text-brand" /></span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">We agree on what a qualified call is up front. If we don't deliver, you don't pay us. That's how sure we are about the system.</p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pb-28">
        <Label n="06">faq</Label>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Before we work together</h2>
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
