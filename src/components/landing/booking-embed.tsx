import { useEffect, useRef } from "react";
import { getCalApi } from "@calcom/embed-react";
import { SketchFrame } from "@/components/landing/doodles";

// Below this width Cal's own mobile booker reserves a tall empty slots panel,
// so phones get the CTA card below instead of an inline calendar.
const NARROW = "(max-width: 639px)";

// The Cal.com booker paints its own canvas, so every surface is made transparent
// here and the site's navy background shows through the iframe.
const EMBED_VARS = {
  "cal-bg": "rgba(9, 22, 40, 0.55)",
  "cal-bg-emphasis": "rgba(83, 162, 199, 0.22)",
  "cal-bg-subtle": "rgba(255, 255, 255, 0.06)",
  "cal-bg-muted": "rgba(255, 255, 255, 0.04)",
  "cal-bg-inverted": "#1B365D",
  "cal-bg-attention": "rgba(255, 176, 32, 0.16)",
  "cal-bg-error": "rgba(255, 92, 92, 0.16)",
  "cal-bg-semantic-info-subtle": "rgba(83, 162, 199, 0.12)",
  "cal-bg-semantic-attention-subtle": "rgba(255, 176, 32, 0.12)",
  "cal-bg-semantic-error-subtle": "rgba(255, 92, 92, 0.12)",
  "cal-border": "rgba(255, 255, 255, 0.16)",
  "cal-border-emphasis": "#53A2C7",
  "cal-border-subtle": "rgba(255, 255, 255, 0.1)",
  "cal-border-muted": "rgba(255, 255, 255, 0.08)",
  "cal-border-booker": "transparent",
  "cal-border-booker-width": "0px",
  "cal-text": "#FFFFFF",
  "cal-text-emphasis": "#FFFFFF",
  "cal-text-subtle": "rgba(255, 255, 255, 0.7)",
  "cal-text-muted": "rgba(255, 255, 255, 0.4)",
  "cal-text-inverted": "#1B365D",
  "cal-brand": "#53A2C7",
  "cal-brand-emphasis": "#3E8CB4",
  "cal-brand-text": "#0E1F35",
  "cal-brand-subtle": "rgba(83, 162, 199, 0.25)",
  "cal-brand-accent": "#0E1F35",
  radius: "10px",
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
