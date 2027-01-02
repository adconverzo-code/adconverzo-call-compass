import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { SampleCalendar } from "@/components/landing/sample-calendar";
import { CallJourney } from "@/components/landing/call-journey";
import { CaseStudies } from "@/components/landing/case-studies";
import { monthlyCallCount } from "@/lib/month-calendar";

afterEach(cleanup);

function press(name: string | RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}

it("opens the correct workweek for each end of the sample month", () => {
  const { container } = render(<SampleCalendar />);
  press("Month");
  expect(container.querySelectorAll("[data-calendar-call]")).toHaveLength(monthlyCallCount);
  press("June 30, 3 calls");
  expect(screen.getByText("Jun 28–30")).toBeVisible();
  expect(screen.getByRole("button", { name: "Next week" })).toBeDisabled();
  press("Previous week");
  expect(screen.getByText("Jun 21–25")).toBeVisible();
  press("Month");
  press("June 1, 3 calls");
  expect(screen.getByText("Jun 1–4")).toBeVisible();
  expect(screen.getByRole("button", { name: "Previous week" })).toBeDisabled();
});

it("walks through qualification, scheduling and a reminder without booking", () => {
  render(<CallJourney />);
  press("Get quote");
  press("No");
  expect(screen.queryByText("Preview available times")).toBeNull();
  press("Yes");
  press("Preview available times");
  press("Tuesday");
  press("11 AM");
  press("Preview reminders");
  expect(screen.getByText(/Tuesday at 11 AM/)).toBeVisible();
  press("Back to the ad");
  expect(screen.getByText("Before")).toBeVisible();
});

it("keeps all eight client stories available and opens their details", () => {
  render(<CaseStudies />);
  expect(screen.getAllByRole("button")).toHaveLength(8);
  press(/Brad Robinson/);
  expect(screen.getByRole("dialog")).toHaveTextContent("The Complete Athlete");
  press("Close");
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("changes weeks on a swipe while letting the page scroll vertically", () => {
  render(<SampleCalendar />);
  const agenda = screen.getByRole("region", { name: "Example homeowner call calendar" });
  const swipe = (x: number, y: number) => {
    const day = screen.getByRole("button", { name: "Wed 9" });
    fireEvent.touchStart(day, { touches: [{ clientX: 200, clientY: 250 }] });
    fireEvent.touchEnd(day, { changedTouches: [{ clientX: x, clientY: y }] });
  };
  swipe(120, 80);
  expect(agenda).toHaveTextContent("Jun 7–11");
  swipe(80, 230);
  expect(agenda).toHaveTextContent("Jun 14–18");
});
