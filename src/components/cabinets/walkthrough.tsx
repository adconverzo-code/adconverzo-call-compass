import { AdShowcase } from "./ad-showcase";
import { CurvyArrow } from "@/components/landing/doodles";
import { useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Mail, MessageCircle } from "lucide-react";

const steps = [
  ["Target", "Pick your ZIP codes."],
  ["Show the ads", "Before and after, side by side."],
  ["Ad copy", "Give homeowners a reason to ask."],
  ["Qualify", "Check scope, budget and timing."],
  ["Book the estimate", "Offer open time slots."],
  ["Remind", "Confirm by text and email."],
] as const;

const zones = [
  { code: "77008", x: 115, y: 80, d: "M-5 -5H260L234 148 5 174Z" },
  { code: "77007", x: 350, y: 92, d: "M260 -5H511V155L234 148Z" },
  { code: "77019", x: 126, y: 229, d: "M-5 174L234 148 278 309H-5Z" },
  { code: "77006", x: 384, y: 220, d: "M234 148L511 155V309H278Z" },
];
function ServiceArea() {
  const [selected, setSelected] = useState(["77008", "77007", "77019"]);
  return (
    <div>
      <p className="mb-4 font-bold">Where do you install cabinets?</p>
      <svg
        viewBox="0 0 500 300"
        role="img"
        aria-label="Illustrative map of the selected service areas"
        className="w-full rounded-xl bg-muted"
      >
        <defs>
          <pattern
            id="streets"
            width="42"
            height="31"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-19)"
          >
            <path d="M0 31V0H42" stroke="var(--background)" strokeWidth="5" fill="none" />
          </pattern>
        </defs>
        {zones.map((z) => (
          <path
            key={z.code}
            d={z.d}
            fill={selected.includes(z.code) ? "var(--brand)" : "var(--border)"}
            fillOpacity={selected.includes(z.code) ? 0.52 : 0.55}
            stroke="var(--background)"
            strokeWidth="5"
          />
        ))}
        <rect width="500" height="300" fill="url(#streets)" opacity=".68" />
        <path
          d="M-8 15 Q115 150 208 159 T505 284 M3 268 Q219 258 324 -8"
          fill="none"
          stroke="var(--background)"
          strokeWidth="9"
        />
        <path
          d="M-10 126 C67 71 118 191 211 156 S350 82 381 105 S421 192 514 143"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="6"
          opacity=".6"
        />
        {zones.map((z) => (
          <g key={z.code} transform={`translate(${z.x} ${z.y})`}>
            <rect
              x="-43"
              y="-19"
              width="86"
              height="38"
              rx="19"
              fill={selected.includes(z.code) ? "var(--foreground)" : "var(--background)"}
            />
            <text
              textAnchor="middle"
              y="6"
              fontSize="18"
              fontWeight="700"
              fill={selected.includes(z.code) ? "var(--background)" : "var(--foreground)"}
            >
              {z.code}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-5 flex flex-wrap gap-2">
        {zones.map(({ code }) => (
          <button
            key={code}
            type="button"
            aria-pressed={selected.includes(code)}
            className="cab-choice"
            onClick={() =>
              setSelected(
                selected.includes(code) ? selected.filter((z) => z !== code) : [...selected, code],
              )
            }
          >
            {selected.includes(code) && <Check size={14} />}
            {code}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Select ZIP codes to change the sample map.
      </p>
    </div>
  );
}

function Choices({
  title,
  choices,
  value,
  onPick,
}: {
  title: string;
  choices: string[];
  value: string;
  onPick: (value: string) => void;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="mb-2 font-semibold">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={item === value}
            className="cab-choice"
            onClick={() => onPick(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Questions({ next }: { next: () => void }) {
  const [owner, setOwner] = useState("Yes"),
    [scope, setScope] = useState("Refacing"),
    [budget, setBudget] = useState("$5k–$10k"),
    [timing, setTiming] = useState("This month");
  return (
    <div>
      <Choices
        title="Do you own the home?"
        choices={["Yes", "No"]}
        value={owner}
        onPick={setOwner}
      />
      <Choices
        title="What do you need?"
        choices={["Refacing", "New cabinets", "Repairs"]}
        value={scope}
        onPick={setScope}
      />
      <Choices
        title="Project budget"
        choices={["Under $5k", "$5k–$10k", "Over $10k"]}
        value={budget}
        onPick={setBudget}
      />
      <Choices
        title="When would you like to start?"
        choices={["This month", "In 1–3 months", "Exploring"]}
        value={timing}
        onPick={setTiming}
      />
      {owner === "Yes" ? (
        <button className="cab-next" onClick={next}>
          Preview available times <ArrowRight size={16} />
        </button>
      ) : (
        <p className="mt-4 text-sm text-brand-ink">
          We’ll need the homeowner to join the estimate.
        </p>
      )}
    </div>
  );
}

export function Appointment({
  slot,
  setSlot,
  next,
}: {
  slot: Slot;
  setSlot: (slot: Slot) => void;
  next: () => void;
}) {
  return (
    <div>
      <p className="text-2xl font-extrabold">Choose a time for a home visit</p>
      <Choices
        title="Day"
        choices={["Tuesday", "Wednesday", "Thursday"]}
        value={slot.day}
        onPick={(day) => setSlot({ ...slot, day })}
      />
      <Choices
        title="Time"
        choices={["9 AM", "11 AM", "2 PM", "4 PM"]}
        value={slot.time}
        onPick={(time) => setSlot({ ...slot, time })}
      />
      <p className="mt-7 font-hand text-2xl text-brand-ink">
        {slot.day} at {slot.time}
      </p>
      <button className="cab-next" onClick={next}>
        Preview reminders <ArrowRight size={16} />
      </button>
      <p className="mt-3 text-xs text-muted-foreground">This demo won’t book a real appointment.</p>
    </div>
  );
}
type Slot = { day: string; time: string };
export function Reminders({ slot }: { slot: Slot }) {
  return (
    <div>
      <h3 className="text-2xl font-extrabold">Your homeowner’s reminders</h3>
      {[
        [
          "Confirmation email",
          `Your cabinet estimate is set for ${slot.day} at ${slot.time}. We’ll bring door samples and measure your kitchen.`,
        ],
        [
          "Text the day before",
          `Are we still on for tomorrow at ${slot.time}? Reply YES to confirm or let us know if you need a new time.`,
        ],
        [
          "Text one hour before",
          "See you in an hour! Have any inspiration photos handy? We’d love to see them.",
        ],
      ].map(([title, message], i) => (
        <div key={title} className="mt-5 flex gap-3 border-t pt-4">
          {i === 0 ? (
            <Mail className="shrink-0 text-brand-ink" />
          ) : (
            <MessageCircle className="shrink-0 text-brand-ink" />
          )}
          <div>
            <p className="font-bold">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Walkthrough() {
  const [step, setStep] = useState(1);
  const [index, change] = useState(0);
  const [slot, setSlot] = useState<Slot>({ day: "Thursday", time: "2 PM" });
  const select = (i: number) => {
    setStep(i);
    if (window.matchMedia("(max-width: 767px)").matches)
      document.getElementById("cabinet-demo")?.scrollIntoView({ block: "start" });
  };
  const adVisible = step === 1 || step === 2;
  return (
    <div className="mx-auto mt-8 grid max-w-5xl items-center gap-6 md:grid-cols-[.94fr_1.06fr] md:gap-12">
      <div className="relative grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">
        <div
          className="absolute left-[1.38rem] top-10 bottom-10 hidden border-l-2 border-dashed border-brand/60 md:block"
          aria-hidden
        />
        {steps.map(([title, details], i) => (
          <button
            type="button"
            key={title}
            aria-controls="cabinet-demo"
            aria-pressed={step === i}
            onClick={() => select(i)}
            className="group relative flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-2 py-3 text-left hover:border-brand aria-pressed:border-brand aria-pressed:bg-secondary md:gap-4 md:border-transparent md:bg-transparent md:py-2 md:pr-5"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-brand bg-background font-hand text-lg text-brand-ink group-aria-pressed:bg-primary group-aria-pressed:text-background">
              {i + 1}
            </span>
            <span>
              <strong className="block text-sm md:text-lg">{title}</strong>
              <span className="hidden text-sm text-muted-foreground md:block">{details}</span>
            </span>
            {step === i && (
              <CurvyArrow className="absolute -right-14 hidden w-20 rotate-[170deg] text-brand lg:block" />
            )}
          </button>
        ))}
      </div>
      <div id="cabinet-demo" className="min-w-0 scroll-mt-5">
        {adVisible ? (
          <AdShowcase index={index} change={change} copy={step === 2} quote={() => select(3)} />
        ) : (
          <div className="rounded-2xl border bg-background p-5 shadow-lg shadow-foreground/5 sm:p-7">
            <div className="mb-4 flex items-center justify-between gap-2 border-b pb-3">
              <p className="cab-label">Step {step + 1} of 6</p>
              <div className="flex gap-2">
                <button
                  aria-label="Previous step"
                  className="cab-choice"
                  onClick={() => select((step + 5) % 6)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  aria-label="Next step"
                  className="cab-choice"
                  onClick={() => select((step + 1) % 6)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
            {step === 0 && <ServiceArea />}
            {step === 3 && <Questions next={() => select(4)} />}
            {step === 4 && <Appointment slot={slot} setSlot={setSlot} next={() => select(5)} />}
            {step === 5 && <Reminders slot={slot} />}
          </div>
        )}
      </div>
    </div>
  );
}
