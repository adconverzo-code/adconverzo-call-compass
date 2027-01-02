import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import { CaseStudies } from "@/components/landing/case-studies";
import { BookingSection } from "@/components/landing/booking-embed";
import { CurvyArrow, Underline } from "@/components/landing/doodles";
import { SampleCalendar } from "@/components/landing/sample-calendar";
import { CallJourney } from "@/components/landing/call-journey";
import { CampaignGallery } from "@/components/landing/campaign-gallery";
import { CALENDLY } from "@/lib/booking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AdConverzo — 50+ qualified calls every month from paid ads" },
      {
        name: "description",
        content:
          "We help you book 50+ qualified calls with homeowners every month through paid ads. Only pay if you get results.",
      },
      { property: "og:title", content: "AdConverzo — 50+ qualified calls every month" },
      {
        property: "og:description",
        content: "Paid ads that book qualified homeowner calls. Only pay if you get results.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const faqs = [
  [
    "What counts as a qualified call?",
    "We check that the caller owns the home, lives in your service area and meets the project, budget and timing criteria you set.",
  ],
  [
    "How does performance pricing work?",
    "Your performance fee depends on the booking target we agree on. We quote setup costs separately. You pay the ad platform directly.",
  ],
  [
    "Who do you work with?",
    "This service is for contractors and home improvement teams that want to speak directly with homeowners.",
  ],
  [
    "What will your team handle?",
    "We run the ads, build the page, screen inquiries and send appointment reminders. We use your sales feedback to improve the campaigns.",
  ],
  [
    "How soon can I expect calls?",
    "Most clients see their first qualified calls within two weeks of launch. Timing depends on your offer, location and ad budget.",
  ],
  [
    "What’s in my free breakdown?",
    "We’ll review what happens between your ad and your calendar, identify where prospects drop off and recommend the first changes to test. You’ll also get a booking estimate based on your budget.",
  ],
];

function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight">
      <svg aria-hidden viewBox="0 0 38 38" className="size-9 text-brand-ink" fill="none">
        <path
          d="M34 34 21 5Q18-1 12 8C6 17-2 34 7 33Q16 33 30 10"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path d="M23 10 35 4 32 17Z" fill="currentColor" />
        <path d="M9 25Q15 20 25 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      AdConverzo
    </span>
  );
}
function Index() {
  return (
    <main className="mx-auto max-w-[1120px] px-5 text-foreground sm:px-9 lg:px-12">
      <section className="pb-14 pt-8 text-center sm:pb-20 sm:pt-10">
        <Wordmark />
        <h1 className="mx-auto mt-9 text-[min(calc((100vw_-_2.5rem)/11.95),4.65rem)] sm:text-[min(7.2vw,4.65rem)] font-extrabold leading-[1.12] tracking-[-.055em] sm:mt-12">
          Book{" "}
          <span className="relative isolate inline-block">
            50+ qualified calls
            <Underline className="absolute -bottom-[.085em] left-0 -z-10 h-[.17em] w-full text-brand" />
          </span>{" "}
          <span className="mt-[.1em] block">every month with paid ads</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[590px] text-balance text-base leading-relaxed text-muted-foreground sm:mt-7 sm:text-xl sm:leading-relaxed">
          We book calls with local homeowners who have a project, a budget and a timeline.
        </p>
        <div className="relative mx-auto mt-7 w-fit sm:mt-8">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-primary px-7 font-bold text-primary-foreground shadow-lg shadow-foreground/15 transition-colors hover:bg-brand-ink sm:min-h-16 sm:px-9 sm:text-lg"
          >
            Get my free breakdown <ArrowUpRight size={21} />
          </a>
          <div className="pointer-events-none mt-4 flex items-center justify-center gap-1 min-[820px]:absolute min-[820px]:left-full min-[820px]:top-1/2 min-[820px]:mt-0 min-[820px]:ml-3 min-[820px]:-translate-y-1/2">
            <CurvyArrow className="hidden h-9 w-16 text-brand min-[820px]:block" />
            <p className="whitespace-nowrap font-hand text-lg leading-tight text-brand-ink min-[820px]:-rotate-6 min-[820px]:text-left min-[820px]:text-[1.35rem]">
              Only pay if you <br className="hidden min-[820px]:block" />
              get results
            </p>
          </div>
        </div>
        <SampleCalendar />
      </section>
      <CallJourney />
      <CampaignGallery />
      <section className="home-section" id="client-stories">
        <h2 className="home-title">Client stories</h2>
        <CaseStudies />
      </section>
      <section
        id="faq"
        className="home-section grid items-start gap-7 md:grid-cols-[0.75fr_1.25fr] md:gap-14"
      >
        <h2 className="home-title md:text-left">Before we work together</h2>
        <div className="divide-y border-y">
          {faqs.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-base font-bold sm:text-lg [&::-webkit-details-marker]:hidden">
                {q}
                <Plus
                  className="shrink-0 text-brand-ink transition-transform group-open:rotate-45"
                  size={21}
                />
              </summary>
              <p className="pb-6 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="booking" className="home-section">
        <h2 className="home-title">Get your free breakdown</h2>
        <div className="booking-box mt-7 sm:mt-9">
          <BookingSection url={CALENDLY} />
        </div>
      </section>
      <footer className="flex flex-col items-center justify-between gap-5 border-t py-9 text-sm sm:flex-row">
        <Wordmark />
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 font-medium text-muted-foreground">
          <Link to="/results" className="hover:text-brand-ink">
            Results
          </Link>
          <a href="mailto:info@adconverzo.com" className="hover:text-brand-ink">
            info@adconverzo.com
          </a>
          <a
            href="https://wa.me/918591882553"
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-ink"
          >
            WhatsApp
          </a>
        </div>
        <p className="text-muted-foreground">© {new Date().getFullYear()} AdConverzo</p>
      </footer>
    </main>
  );
}
