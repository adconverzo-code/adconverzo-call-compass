import { useState } from "react";
import { ChartColumn, Check } from "lucide-react";

const dollars = (amount: number) => "$" + amount.toLocaleString("en-US");

function Slider({
  title,
  min,
  max,
  step = 1,
  value,
  set,
  display,
}: {
  title: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  set: (value: number) => void;
  display: string;
}) {
  return (
    <input
      aria-label={title}
      aria-valuetext={display}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => set(event.currentTarget.valueAsNumber)}
      className="cab-range"
      style={{ backgroundSize: `${(100 * (value - min)) / (max - min)}% 100%` }}
    />
  );
}

export function Calculator() {
  const [spend, setSpend] = useState(44);
  const [visits, setVisits] = useState(25);
  const [ticket, setTicket] = useState(8000);
  const jobs = Math.round(visits * 0.4);
  const appointments = visits + " appointment" + (visits === 1 ? "" : "s");
  return (
    <div className="mx-auto max-w-[900px] text-center">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Daily ad spend</h2>
      <p className="mt-4 text-muted-foreground">
        You pay the ad platform directly. Adjust your budget anytime.
      </p>
      <div className="cab-math mt-8">
        <p className="text-5xl font-extrabold tracking-tight sm:text-6xl">{dollars(spend)}</p>
        <p className="mt-2 font-semibold text-brand-ink">per day</p>
        <Slider
          title="Daily ad budget"
          min={44}
          max={300}
          value={spend}
          set={setSpend}
          display={dollars(spend)}
        />
        <p className="mt-3 text-sm text-muted-foreground">Daily ad budget</p>
        <div className="mt-7 rounded-2xl border-2 border-calendar-green-ink/40 bg-calendar-green/60 p-5 sm:p-7">
          <p className="font-semibold">Estimated homeowner requests per day</p>
          <output className="my-2 block text-5xl font-extrabold text-calendar-green-ink">
            {(spend / 35).toFixed(1)}
          </output>
          <p className="text-sm text-muted-foreground">
            Assumes $35 per request. Actual costs vary.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
          {["Your ad account", "No markup", "You set the limit"].map((text) => (
            <span key={text} className="inline-flex items-center gap-1">
              <Check size={16} className="text-brand-ink" />
              {text}
            </span>
          ))}
        </div>
      </div>
      <div className="cab-math mt-10 sm:mt-14">
        <ChartColumn className="mx-auto mb-3 size-10 text-brand-ink" aria-hidden />
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Quick math</h2>
        <p className="mt-2 text-muted-foreground">What could those appointments be worth?</p>
        <div className="mt-9">
          <p className="text-left font-bold">Appointments booked per month</p>
          <Slider
            title="Appointments booked per month"
            min={0}
            max={100}
            value={visits}
            set={setVisits}
            display={appointments}
          />
          <p className="mt-4 text-2xl font-extrabold text-brand-ink sm:text-3xl">{appointments}</p>
        </div>
        <div className="mt-9">
          <p className="text-left font-bold">Average job value</p>
          <Slider
            title="Average job value"
            min={0}
            max={20000}
            step={100}
            value={ticket}
            set={setTicket}
            display={dollars(ticket)}
          />
          <p className="mt-4 text-2xl font-extrabold text-brand-ink sm:text-3xl">
            {dollars(ticket)}
          </p>
        </div>
        <div
          className="mt-9 grid gap-4 border-t pt-7 min-[550px]:grid-cols-2 sm:gap-7"
          aria-live="polite"
        >
          {[
            [jobs, "Jobs won at a 40% close rate"],
            [dollars(jobs * ticket), "Estimated monthly revenue"],
          ].map(([number, label]) => (
            <div key={label} className="rounded-2xl border border-brand/30 bg-muted px-2 py-6">
              <p className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-5xl">
                {number}
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
