import { useEffect, useRef } from "react";
import { getCalApi } from "@calcom/embed-react";
import { SketchFrame } from "@/components/landing/doodles";

// Below this width Cal's own mobile booker reserves a tall empty slots panel,
// so phones get the CTA card below instead of an inline calendar.
const NARROW = "(max-width: 639px)";

// Cal.com's own black canvas, with the booker card and muted labels lifted a
// little so the calendar separates from the black panel it sits in.
const EMBED_VARS = {
  "cal-bg": "#0f0f0f",
  "cal-bg-subtle": "#1f1f1f",
  "cal-bg-muted": "#1a1a1a",
  "cal-text-subtle": "rgba(255, 255, 255, 0.75)",
  "cal-text-muted": "rgba(255, 255, 255, 0.5)",
  "cal-border-subtle": "rgba(255, 255, 255, 0.12)",
};

type BookingEmbedProps = { url: string; className?: string };

function BookingEmbed({ url, className }: BookingEmbedProps) {
  const host = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = host.current;
    if (started.current || !el || window.matchMedia(NARROW).matches) return;
    started.current = true;

    const { origin, pathname } = new URL(url);
    const calLink = pathname.replace(/^\/+/, "");
    let cancelled = false;

    void (async () => {
      const Cal = await getCalApi();
      if (cancelled) return;
      Cal("init", { origin });
      // Cal.com's own dark token, so the whole canvas paints their black.
      Cal("ui", {
        theme: "dark",
        layout: "month_view",
        hideEventTypeDetails: true,
        cssVarsPerTheme: { dark: EMBED_VARS, light: EMBED_VARS },
      });
      Cal("inline", { elementOrSelector: el, calLink });
    })();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return <div ref={host} className={className} />;
}

type BookingSectionProps = { url: string };

export function BookingSection({ url }: BookingSectionProps) {
  return (
    <>
      <div className="booking-embed-wrap mx-auto max-w-5xl">
        <BookingEmbed url={url} className="booking-embed" />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="booking-cta sketch-panel mx-auto block max-w-md"
      >
        <SketchFrame className="sketch-outline text-brand" />
        <p className="-rotate-2 font-hand text-2xl text-brand">tap to pick a time</p>
        <p className="mt-3 text-2xl font-bold">Open the booking calendar</p>
        <p className="mt-2 text-sm text-muted-foreground">45 min · free business breakdown</p>
      </a>
    </>
  );
}
