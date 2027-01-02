import { useRef, useState } from "react";
import { CalendarCheck2, ChevronLeft, ChevronRight } from "lucide-react";
import { calendarMonth, monthCells, monthlyCallCount, monthDays } from "@/lib/month-calendar";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const tones = [
  "bg-calendar-blue text-calendar-blue-ink border-brand",
  "bg-calendar-green text-calendar-green-ink border-emerald-500/70",
  "bg-muted text-foreground border-foreground/45",
];
type Day = (typeof monthDays)[number];
function Agenda({ day }: { day: Day }) {
  return (
    <div className="grid gap-2">
      {day.calls.map((call, i) => (
        <div
          key={call.time}
          data-calendar-call
          className={`flex items-center justify-between rounded-xl border-l-[3px] px-3 py-2.5 md:block md:px-2 lg:px-3 ${tones[(day.day + i) % tones.length]}`}
        >
          <div>
            <p className="text-sm font-bold md:text-xs lg:text-sm">{call.project}</p>
            <p className="mt-0.5 text-xs font-medium">{call.name}</p>
          </div>
          <p className="text-xs font-semibold tabular-nums md:mt-2">{call.time}</p>
        </div>
      ))}
    </div>
  );
}

export function SampleCalendar() {
  const [month, setMonth] = useState(false);
  const [selected, setSelected] = useState(9);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const week = Math.floor((selected + 1) / 7);
  const weekDays = monthCells.slice(week * 7 + 1, week * 7 + 6).filter((d): d is Day => !!d);
  function choose(d: Day) {
    setSelected(d.day);
    setMonth(false);
  }
  function shift(by: number) {
    const next = week + by;
    if (next < 0 || next > 4) return;
    const first = monthCells.slice(next * 7 + 1, next * 7 + 6).find(Boolean);
    if (first) choose(first);
  }
  const selectedDay = monthDays[selected - 1]!;
  return (
    <section
      id="hero-calendar"
      aria-label="Example homeowner call calendar"
      className="mx-auto mt-10 max-w-5xl text-left sm:mt-14"
    >
      <div className="overflow-hidden rounded-[1.6rem] border bg-background shadow-[0_18px_54px_-20px_rgba(27,54,93,0.2)]">
        <div className="paper-panel grid grid-cols-[1fr_auto] items-center gap-y-3 bg-muted/45 px-3 py-4 sm:px-6 md:grid-cols-[1fr_auto_auto] md:gap-x-3 md:py-5 lg:gap-x-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <CalendarCheck2
              className="hidden shrink-0 text-brand-ink min-[390px]:block md:hidden min-[840px]:block"
              size={22}
            />
            <h2 className="whitespace-nowrap text-[.95rem] font-extrabold tracking-tight sm:text-lg lg:text-xl">
              {calendarMonth}
            </h2>
            <span className="hidden items-center gap-2 rounded-full bg-calendar-green px-3 py-1.5 text-xs font-semibold text-calendar-green-ink md:flex">
              <span className="size-1.5 rounded-full bg-emerald-600" />
              {monthlyCallCount} homeowner calls
            </span>
          </div>
          <div className="col-span-2 row-start-2 flex min-h-9 items-center justify-between md:col-span-1 md:row-start-1 md:col-start-2">
            <span className="flex items-center gap-1.5 text-[11px] min-[370px]:text-xs font-semibold text-calendar-green-ink md:hidden max-[355px]:gap-1">
              <span className="size-1.5 rounded-full bg-emerald-600" />
              {monthlyCallCount} homeowner calls
            </span>
            {!month && (
              <div className="flex items-center gap-1 sm:gap-2 max-[355px]:gap-0.5">
                <button
                  aria-label="Previous week"
                  disabled={week === 0}
                  className="home-arrow bg-background max-[355px]:size-8"
                  onClick={() => shift(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-14 text-center text-xs font-semibold tabular-nums sm:min-w-16"
                >
                  Jun {weekDays[0]?.day}–{weekDays.at(-1)?.day}
                </span>
                <button
                  aria-label="Next week"
                  disabled={week === 4}
                  className="home-arrow bg-background max-[355px]:size-8"
                  onClick={() => shift(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
          <div className="relative grid grid-cols-2 rounded-xl border bg-muted p-1 text-xs font-bold sm:text-sm">
            <span
              aria-hidden
              className={`absolute inset-y-1 left-1 w-[calc(50%_-_4px)] rounded-lg bg-background shadow-sm motion-safe:transition-transform motion-safe:duration-200 ${month ? "translate-x-full" : ""}`}
            />
            {["Week", "Month"].map((label, i) => (
              <button
                key={label}
                className="relative cursor-pointer rounded-lg px-2.5 py-2 text-muted-foreground aria-pressed:text-foreground sm:px-4"
                aria-pressed={i === Number(month)}
                onClick={() => setMonth(i === 1)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {month ? (
          <div className="calendar-reveal grid h-[18rem] grid-cols-7 grid-rows-[2.5rem_repeat(5,1fr)] border-t md:h-[21rem]">
            {weekdays.map((d) => (
              <p
                className="self-center text-center text-xs font-semibold text-muted-foreground"
                key={d}
              >
                {d}
              </p>
            ))}
            {monthCells.map((d, i) =>
              d?.calls.length ? (
                <button
                  key={i}
                  className="group grid cursor-pointer place-content-center justify-items-center gap-1.5 border-t transition-colors hover:bg-secondary"
                  aria-label={`June ${d.day}, ${d.calls.length} calls`}
                  onClick={() => choose(d)}
                >
                  <span className="text-sm font-bold">{d.day}</span>
                  <span className="flex gap-0.5">
                    {d.calls.map((c, j) => (
                      <span
                        key={c.time}
                        data-calendar-call
                        className={`size-1.5 rounded-full sm:size-2 ${["bg-brand", "bg-emerald-500", "bg-foreground/60"][(d.day + j) % 3]}`}
                      />
                    ))}
                  </span>
                </button>
              ) : (
                <span
                  key={i}
                  className="grid place-items-center border-t bg-muted/60 text-sm text-muted-foreground"
                >
                  {d?.day}
                </span>
              ),
            )}
          </div>
        ) : (
          <div
            className="h-[18rem] touch-pan-y touch-pinch-zoom border-t md:h-[21rem]"
            onTouchStart={(e) => {
              const p = e.touches[0];
              gesture.current = p && e.touches.length === 1 ? { x: p.clientX, y: p.clientY } : null;
            }}
            onTouchEnd={(e) => {
              const start = gesture.current,
                end = e.changedTouches[0];
              gesture.current = null;
              if (!start || !end) return;
              const dx = end.clientX - start.x;
              if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.y) * 1.5)
                shift(dx < 0 ? 1 : -1);
            }}
            onTouchCancel={() => {
              gesture.current = null;
            }}
          >
            <div
              key={`week-${week}`}
              className="calendar-reveal grid grid-flow-col auto-cols-fr divide-x md:h-full"
            >
              {weekDays.map((d) => (
                <div key={d.day} className="min-w-0 px-1 py-2.5 md:px-2 md:py-4 lg:px-3">
                  <button
                    className="mx-auto flex w-full cursor-pointer flex-col items-center justify-center gap-1 text-xs font-semibold text-muted-foreground md:hidden"
                    aria-pressed={selected === d.day}
                    onClick={() => choose(d)}
                  >
                    {weekdays[(d.day + 1) % 7]}
                    <span
                      className={`grid size-8 place-items-center rounded-full text-sm transition-colors ${selected === d.day ? "bg-foreground text-background" : ""}`}
                    >
                      {d.day}
                    </span>
                  </button>
                  <div className="hidden md:block">
                    <p className="mb-3 text-center text-sm font-semibold text-muted-foreground">
                      {weekdays[(d.day + 1) % 7]}{" "}
                      <span className="ml-1 text-foreground">{d.day}</span>
                    </p>
                    <Agenda day={d} />
                  </div>
                </div>
              ))}
            </div>
            <div key={`day-${selected}`} className="calendar-reveal px-4 md:hidden">
              <Agenda day={selectedDay} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
