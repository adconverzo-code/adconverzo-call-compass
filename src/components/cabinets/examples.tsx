import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  MessagesSquare,
  History,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const visits = [
  ["9 AM", "Lena P.", "Pantry cabinets"],
  ["2 PM", "Ben W.", "Kitchen refacing"],
  ["4 PM", "Jo S.", "Custom island"],
  ["10 AM", "Ava R.", "Kitchen remodel"],
] as const;
const messages = [
  [
    "Lena P.",
    "Can you bring a sample of the white oak?",
    "Of course. We’ll bring both oak finishes to your pantry estimate at 9 AM.",
  ],
  [
    "Ben W.",
    "Thursday at 2 works for us.",
    "Great, you’re booked. We’ll measure the doors and drawers for refacing.",
  ],
  [
    "Jo S.",
    "Could the island include a bin drawer?",
    "Yes. We’ll measure the clearance when we visit and include it in the quote.",
  ],
] as const;
const followup = [
  ["First visit", "Ava asked for a quote on a kitchen remodel."],
  ["Quote sent", "She put the project on hold until her flooring was finished."],
  ["Follow-up", "A text two weeks later confirmed the floor was in."],
  ["Return visit booked", "Ava chose 10 AM to finalize finishes with the estimator."],
] as const;

function SampleMonth() {
  const [offset, setOffset] = useState(0);
  const month = new Date(2027, 5 + offset, 1);
  const start = month.getDay();
  const [day, setDay] = useState(17);
  const count = new Date(2027, 6 + offset, 0).getDate();
  const monthName = month.toLocaleString("en-US", { month: "long", year: "numeric" });
  function appointments(date: number) {
    const weekday = (start + date - 1) % 7;
    if (weekday === 0 || weekday === 6 || date % 5 === 0) return [];
    const from = (date + 3) % visits.length;
    return visits.slice(from, from + (date % 2 ? 2 : 1));
  }
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        {[-1, 0, 1].map((dir) =>
          dir === 0 ? (
            <strong key="month">{monthName}</strong>
          ) : (
            <button
              key={dir}
              className="cab-choice"
              aria-label={dir < 0 ? "Previous month" : "Next month"}
              onClick={() => {
                setOffset(offset + dir);
                setDay(1);
              }}
            >
              {dir < 0 ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          ),
        )}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div className="py-1 text-muted-foreground" key={d}>
            {d}
          </div>
        ))}
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            style={i === 0 ? { gridColumnStart: start + 1 } : undefined}
            className="flex h-11 cursor-pointer flex-col items-center justify-center rounded-lg hover:bg-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            aria-pressed={day === i + 1}
            aria-label={`Day ${i + 1}, ${appointments(i + 1).length} visits`}
            onClick={() => setDay(i + 1)}
          >
            {i + 1}
            <span className="flex h-1 gap-1">
              {appointments(i + 1).map(([time]) => (
                <span key={time} className="size-1 rounded-full bg-brand" />
              ))}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-5 border-t pt-4 text-sm" aria-live="polite">
        <strong>
          {month.toLocaleString("en-US", { month: "long" })} {day}
        </strong>
        {appointments(day).length === 0 && <p className="mt-2">No visits scheduled.</p>}
        {appointments(day).map(([time, name, job]) => (
          <p key={time} className="mt-2">
            {time} · {name} · {job}
          </p>
        ))}
      </div>
    </div>
  );
}

function Inbox() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {messages.map(([name], i) => (
          <button
            className="cab-choice"
            key={name}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="mt-8 max-w-[85%] rounded-2xl rounded-bl-none bg-muted p-4">
          {messages[active]![1]}
        </p>
        <p className="mt-4 ml-auto max-w-[85%] rounded-2xl rounded-br-none bg-secondary p-4">
          {messages[active]![2]}
        </p>
      </div>
    </div>
  );
}

const examples = [
  {
    title: "Estimate calendar",
    icon: CalendarDays,
    action: "Open calendar",
    rows: visits.slice(0, 2).map(([time, name, job]) => [time + " · " + name, job]),
    details: <SampleMonth />,
  },
  {
    title: "Homeowner replies",
    icon: MessagesSquare,
    action: "Read conversations",
    rows: messages.slice(0, 2).map(([name, message]) => [name, message]),
    details: <Inbox />,
  },
  {
    title: "Past quotes",
    icon: History,
    action: "See follow-up",
    rows: [
      ["Ava R.", "Kitchen remodel"],
      ["Return visit booked", "10 AM · Finish selection"],
    ],
    details: (
      <ol>
        {followup.map(([title, note]) => (
          <li key={title} className="mb-4 border-l-2 border-brand pl-4">
            <p className="font-bold">{title}</p>
            <p className="mt-1 text-muted-foreground">{note}</p>
          </li>
        ))}
      </ol>
    ),
  },
];

export function Workday() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : examples[open];
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {examples.map(({ title, icon: Icon, rows, action }, index) => (
        <button
          type="button"
          key={title}
          onClick={() => setOpen(index)}
          className="paper-panel flex cursor-pointer flex-col rounded-2xl border p-6 text-left transition hover:border-brand hover:shadow-lg hover:shadow-foreground/5"
        >
          <Icon className="mb-5 text-brand-ink" size={26} />
          <span className="mb-4 text-xl font-bold">{title}</span>
          {rows.map(([top, bottom]) => (
            <span key={top} className="block w-full border-t py-4 text-sm">
              <strong>{top}</strong>
              <span className="mt-1 block text-muted-foreground">{bottom}</span>
            </span>
          ))}
          <span className="mt-auto flex items-center gap-2 pt-3 font-semibold text-brand-ink">
            {action} <ArrowUpRight size={17} />
          </span>
        </button>
      ))}
      <Dialog
        open={!!current}
        onOpenChange={(value) => {
          if (!value) setOpen(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] w-[94%] max-w-lg overflow-y-auto rounded-2xl">
          <DialogTitle>{current?.title}</DialogTitle>
          <DialogDescription>Illustrative cabinet business activity</DialogDescription>
          {current?.details}
        </DialogContent>
      </Dialog>
    </div>
  );
}
