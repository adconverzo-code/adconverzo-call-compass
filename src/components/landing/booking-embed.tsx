import { useEffect, useRef, useState } from "react";
import { getCalApi } from "@calcom/embed-react";
import { SketchFrame } from "@/components/landing/doodles";

// Below this width Cal's own mobile booker reserves a tall empty slots panel,
// so phones get the CTA card below instead of an inline calendar.
const NARROW = "(max-width: 639px)";

// Cal runs in a separate document, so pass it the same light palette as the page.
function bookingColors(host: HTMLElement) {
  const styles = getComputedStyle(host);
  const color = (name: string) => styles.getPropertyValue(name).trim();
  return {
    "cal-bg": color("--background"),
    "cal-bg-subtle": color("--muted"),
    "cal-bg-muted": color("--secondary"),
    "cal-text": color("--foreground"),
    "cal-text-emphasis": color("--foreground"),
    "cal-text-subtle": color("--muted-foreground"),
    "cal-text-muted": color("--muted-foreground"),
    "cal-border-subtle": color("--border"),
    "cal-brand-color": color("--primary"),
    "cal-brand-text": color("--primary-foreground"),
  };
}

type BookingEmbedProps = { url: string; className?: string };

function BookingEmbed({ url, className }: BookingEmbedProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const { origin, pathname } = new URL(url);
    const calLink = pathname.replace(/^\/+/, "");
    let cancelled = false;

    void (async () => {
      const Cal = await getCalApi();
      if (cancelled) return;
      Cal("init", { origin });
      const colors = bookingColors(el);
      Cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: true,
        cssVarsPerTheme: { light: colors, dark: colors },
      });
      Cal("inline", { elementOrSelector: el, calLink, config: { theme: "light" } });
    })();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return <div ref={host} className={className} />;
}

type BookingSectionProps = { url: string };

export function BookingSection({ url }: BookingSectionProps) {
  const [inline, setInline] = useState(false);

  useEffect(() => {
    const narrow = window.matchMedia(NARROW);
    const update = () => setInline(!narrow.matches);
    update();
    narrow.addEventListener("change", update);
    return () => narrow.removeEventListener("change", update);
  }, []);

  return (
    <>
      <div className="booking-embed-wrap mx-auto max-w-5xl">
        {inline && <BookingEmbed url={url} className="booking-embed" />}
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="booking-cta sketch-panel mx-auto block max-w-md"
      >
        <SketchFrame className="sketch-outline text-brand" />
        <p className="-rotate-2 font-hand text-2xl text-brand-ink">tap to pick a time</p>
        <p className="mt-3 text-2xl font-bold">Open the booking calendar</p>
        <p className="mt-2 text-sm text-muted-foreground">45 min · free business breakdown</p>
      </a>
    </>
  );
}
