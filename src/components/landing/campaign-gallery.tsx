import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const campaigns = [
  {
    count: 155,
    period: "May 2026",
    spend: "$23,789.35",
    cost: "$153.48",
    width: 1290,
    height: 1761,
  },
  {
    count: 29,
    period: "September 2025",
    spend: "$2,616.53",
    cost: "$90.23",
    width: 1284,
    height: 1183,
  },
  {
    count: 42,
    purchases: true,
    period: "October 2025",
    spend: "$1,133.90",
    cost: "$27.00",
    width: 903,
    height: 622,
  },
  {
    count: 89,
    period: "Nov – Dec 2025",
    spend: "$12,203.92",
    cost: "$137.12",
    width: 1290,
    height: 1792,
  },
  {
    count: 82,
    period: "Jan – Feb 2026",
    spend: "$12,571.70",
    cost: "$153.31",
    width: 1290,
    height: 1754,
  },
  {
    count: 54,
    period: "August 2025",
    spend: "$5,694.74",
    cost: "$105.46",
    width: 1024,
    height: 999,
  },
];

export function CampaignGallery() {
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const item = campaigns[index]!;
  const src = `/images/campaign-proof-${index + 1}.jpg`;
  return (
    <section id="results" className="home-section">
      <h2 className="home-title">Inside our ad campaigns</h2>
      <p className="home-intro">Explore the original Meta reports.</p>
      <div className="mt-9 grid overflow-hidden rounded-3xl border md:grid-cols-[.95fr_1.05fr]">
        <div className="p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c, i) => (
              <button
                key={c.period}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
                className="cursor-pointer rounded-xl border px-1 py-2.5 text-xs font-bold hover:border-brand aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background sm:text-sm"
              >
                {c.count} {c.purchases ? "purchases" : "bookings"}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-8 md:mt-12">
            <p className="font-medium text-muted-foreground">{item.period}</p>
            <p className="mt-1 text-5xl font-extrabold tracking-tight lg:text-6xl">{item.count}</p>
            <p className="mt-2 text-lg font-semibold">
              {item.purchases ? "website purchases" : "booked appointments"}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-2 border-t pt-5">
              {[
                [item.cost, item.purchases ? "Per purchase" : "Per booking"],
                [item.spend, "Ad spend"],
              ].map(([value, label]) => (
                <div className="flex flex-col-reverse" key={label}>
                  <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</dt>
                  <dd className="text-lg font-extrabold tracking-tight text-brand-ink sm:text-2xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <button
          className="paper-panel group relative grid h-[350px] cursor-zoom-in place-items-center bg-muted p-5 sm:h-[460px] md:h-auto md:min-h-[465px]"
          aria-label="Enlarge campaign report"
          onClick={() => setEnlarged(true)}
        >
          <img
            className="max-h-[310px] w-auto max-w-full rounded-lg object-contain shadow-lg shadow-foreground/10 sm:max-h-[416px]"
            src={src}
            alt={`Meta report for ${item.count} ${item.purchases ? "purchases" : "appointments"}`}
            width={item.width}
            height={item.height}
            loading="lazy"
          />
          <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-primary text-background group-hover:bg-brand-ink">
            <Expand size={18} />
          </span>
        </button>
      </div>
      <div className="mt-7 text-center">
        <Link
          to="/results"
          className="inline-flex items-center gap-2 border-b border-brand pb-1 font-bold text-brand-ink hover:text-foreground"
        >
          View all 12 case studies <ArrowRight size={18} />
        </Link>
      </div>
      <Dialog open={enlarged} onOpenChange={setEnlarged}>
        <DialogContent className="max-h-[92dvh] max-w-3xl overflow-auto">
          <DialogTitle>
            {item.count} {item.purchases ? "purchases" : "appointments"} · {item.period}
          </DialogTitle>
          <DialogDescription>
            <a
              className="inline-flex items-center gap-1 text-brand-ink underline"
              target="_blank"
              href={src}
              rel="noreferrer"
            >
              Open full size <ArrowUpRight size={16} />
            </a>
          </DialogDescription>
          <img
            className="mx-auto max-h-[70dvh] max-w-full object-contain"
            src={src}
            alt="Original Meta Ads Manager report"
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
