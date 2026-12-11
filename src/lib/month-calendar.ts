// June 2027 is an illustrative full month, not the owner's live appointments.
export const calendarMonth = "June 2027";
let weekdayIndex = 0;
export const monthDays = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;
  const weekday = (index + 2) % 7;
  const count = weekday === 0 || weekday === 6 ? 0 : weekdayIndex++ < 13 ? 3 : 2;
  return { day, calls: Array.from({ length: count }, (_, call) => ({ time: ["9a", "11a", "2p"][call] ?? "9a", label: "Qualified call" })) };
});
export const monthCells = [null, null, ...monthDays, null, null, null];
export const monthlyCallCount = monthDays.reduce((total, day) => total + day.calls.length, 0);
