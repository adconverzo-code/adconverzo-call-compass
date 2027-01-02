import { ChevronLeft, ChevronRight, Globe2, PanelsTopLeft } from "lucide-react";

const ads = [
  {
    hook: "Same kitchen. New cabinet doors.",
    copy: "Happy with your layout? Keep the cabinet boxes and update the doors, drawer fronts and hardware.",
    title: "Cabinet refacing",
    photo: "Before and after refacing with white and navy cabinet fronts",
  },
  {
    hook: "Will new doors fit your cabinets?",
    copy: "We’ll check your hinges, measure each opening and show you which doors work with your existing frames.",
    title: "In-home measurements",
    photo: "Installer fitting a hinge to a white Shaker cabinet",
  },
  {
    hook: "White uppers or navy lowers? Try both.",
    copy: "See door samples in your kitchen light. We’ll bring finishes, measure your cabinets and price the work.",
    title: "Choose your finish",
    photo: "White Shaker cabinets with navy drawers and brass pulls",
  },
] as const;

export function AdShowcase({
  index,
  change,
  copy,
  quote,
}: {
  index: number;
  change: (n: number) => void;
  copy: boolean;
  quote: () => void;
}) {
  const ad = ads[index]!;
  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="rounded-[2.3rem] border-[7px] border-foreground bg-background p-2 shadow-xl shadow-foreground/10">
        <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-foreground" />
        <div className="overflow-hidden rounded-[1.4rem] border">
          <div className="flex items-center gap-2 px-3 pt-3">
            <div className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <PanelsTopLeft size={19} />
            </div>
            <div>
              <p className="text-sm font-bold">Houston Cabinet Co.</p>
              <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                Sponsored · <Globe2 size={11} />
              </p>
            </div>
          </div>
          <div aria-live="polite">
            <p className="px-3 py-3 text-sm font-semibold">{ad.hook}</p>
            {copy && <p className="px-3 pb-4 text-sm leading-relaxed">{ad.copy}</p>}
            <div
              role="img"
              aria-label={ad.photo}
              className={`relative flex overflow-hidden ${copy ? "aspect-[1.65]" : "aspect-square"}`}
            >
              {index === 0 ? (
                ["Before", "After"].map((label, i) => (
                  <div
                    key={label}
                    className="relative w-1/2 first:border-r-2 first:border-white"
                    style={{
                      backgroundImage: "url(/images/cabinets/campaign.jpg)",
                      backgroundSize: "305% auto",
                      backgroundPosition: i === 0 ? "0% center" : "50% center",
                      backgroundRepeat: "no-repeat",
                    }}
                  >
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded bg-foreground/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-background">
                      {label}
                    </span>
                  </div>
                ))
              ) : (
                <div
                  className="w-full"
                  style={{
                    backgroundImage: "url(/images/cabinets/campaign.jpg)",
                    backgroundSize: "304% auto",
                    backgroundPosition: index === 1 ? "100% 24%" : "50% 56%",
                  }}
                />
              )}
            </div>
            <div className="flex items-center justify-between gap-2 bg-muted px-3 py-3">
              <strong className="text-xs">{ad.title}</strong>
              <button
                onClick={quote}
                className="shrink-0 cursor-pointer rounded-md bg-primary px-3 py-2 text-xs font-bold text-primary-foreground hover:bg-brand-ink"
              >
                Get quote
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          aria-label="Previous ad"
          className="cab-choice"
          onClick={() => change((index + ads.length - 1) % ads.length)}
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex items-center">
          {ads.map((item, i) => (
            <button
              key={item.title}
              aria-label={`View ad ${i + 1}`}
              onClick={() => change(i)}
              aria-pressed={i === index}
              className="group cursor-pointer px-1.5 py-3"
            >
              <span className="block h-2 w-2 rounded-full bg-border group-aria-pressed:w-6 group-aria-pressed:bg-brand-ink" />
            </button>
          ))}
        </div>
        <button
          aria-label="Next ad"
          className="cab-choice"
          onClick={() => change((index + 1) % ads.length)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
