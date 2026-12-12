// June 2027 is an illustrative full month with sample (fictional) prospects, not the owner's live appointments.
export const calendarMonth = "June 2027";
const prospects = [
  "Sarah M. · Dental", "James R. · Roofing", "Priya K. · Realty", "Mike T. · HVAC", "Emma L. · Med Spa", "David C. · Law",
  "Olivia P. · Solar", "Ryan B. · Plumbing", "Aisha N. · Clinic", "Tom W. · Fitness", "Lucas G. · Realty", "Chloe H. · Dental",
  "Noah S. · Coaching", "Mia D. · Skincare", "Ethan F. · Remodel",
];
const times = ["9:00a", "11:30a", "2:00p"];
let weekdayIndex = 0;
let callIndex = 0;
export const monthDays = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;
  const weekday = (index + 2) % 7;
  const count = weekday === 0 || weekday === 6 ? 0 : weekdayIndex++ < 13 ? 3 : 2;
  return { day, calls: Array.from({ length: count }, (_, call) => {
    const [name, business] = (prospects[callIndex++ % prospects.length] ?? "Prospect · Business").split(" · ");
    return { time: times[call] ?? "9:00a", name: name ?? "Prospect", business: business ?? "", label: `Qualified call with ${name}, ${business}` };
  }) };
});
export const monthCells = [null, null, ...monthDays, null, null, null];
export const monthlyCallCount = monthDays.reduce((total, day) => total + day.calls.length, 0);
