// Illustrative homeowner inquiries, kept separate from the live Cal.com embed.
export const calendarMonth = "June 2027";
const homeowners = [
  "Sarah M.",
  "James R.",
  "Priya K.",
  "Mike T.",
  "Emma L.",
  "David C.",
  "Olivia P.",
  "Ryan B.",
  "Aisha N.",
  "Tom W.",
  "Lucas G.",
  "Chloe H.",
  "Noah S.",
  "Mia D.",
  "Ethan F.",
  "Lena V.",
  "Marcus J.",
  "Anna R.",
  "Will T.",
  "Zoe C.",
  "Grace P.",
  "Ben W.",
  "Ava S.",
  "Leo D.",
  "Amelia Y.",
  "Dean R.",
  "Lily E.",
  "Ali Z.",
  "Rose K.",
  "Jack M.",
  "Mae B.",
  "Taylor F.",
  "Maya K.",
  "Sam P.",
  "Dana W.",
  "Theo J.",
  "Erin H.",
  "Ian T.",
  "Bella C.",
  "Drew L.",
  "John A.",
  "Leah N.",
  "Ruby W.",
  "Kai M.",
  "Alex D.",
  "Nora F.",
  "Caleb S.",
  "Max B.",
  "Sofia R.",
  "Chris T.",
  "Jane W.",
  "Luis P.",
  "Liam K.",
  "Mila V.",
  "Amy L.",
  "Jamie E.",
  "Eli G.",
];
const projects = [
  "Kitchen remodel",
  "Roof repair",
  "New windows",
  "Bath remodel",
  "Deck build",
  "New flooring",
  "Cabinet refacing",
  "Exterior paint",
] as const;
const times = [
  ["9:00 AM", "11:30 AM", "2:00 PM"],
  ["8:30 AM", "1:00 PM", "4:30 PM"],
  ["9:30 AM", "12:00 PM", "3:00 PM"],
  ["10:00 AM", "2:30 PM", "5:00 PM"],
];

let weekdayIndex = 0;
let callIndex = 0;
export const monthDays = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;
  const weekday = (index + 2) % 7;
  const weekend = weekday === 0 || weekday === 6;
  const shortDay = [2, 4, 8, 11, 15, 18, 21, 24, 29].includes(day);
  const slots = weekend ? [] : times[weekdayIndex++ % times.length]!.slice(0, shortDay ? 2 : 3);
  const calls = slots.map((time) => {
    const i = callIndex++;
    return {
      time,
      name: homeowners[i]!,
      project: projects[(i + Math.floor(i / projects.length) * 3) % projects.length]!,
    };
  });
  return { day, calls };
});
export const monthCells = [null, null, ...monthDays, null, null, null];
export const monthlyCallCount = monthDays.reduce((total, day) => total + day.calls.length, 0);
