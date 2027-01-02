import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Calculator } from "@/components/cabinets/calculator";
import { Walkthrough } from "@/components/cabinets/walkthrough";
import { Workday } from "@/components/cabinets/examples";

afterEach(cleanup);

it("matches the reference inputs, defaults, and rounding", () => {
  render(<Calculator />);
  expect(screen.getAllByRole("slider")).toHaveLength(3);
  expect(screen.getByText("$80,000")).toBeVisible();
  expect(screen.getByText("1.3")).toBeVisible();
  const daily = screen.getByLabelText("Daily ad budget");
  expect(daily).toHaveAttribute("min", "44");
  expect(daily).toHaveAttribute("max", "300");
  fireEvent.change(daily, { target: { value: "300" } });
  expect(screen.getByText("8.6")).toBeVisible();
  const count = screen.getByLabelText("Appointments booked per month");
  fireEvent.change(count, { target: { value: "27" } });
  expect(screen.getByText("11")).toBeVisible();
  expect(screen.getByText("$88,000")).toBeVisible();
  fireEvent.change(count, { target: { value: "100" } });
  fireEvent.change(screen.getByLabelText("Average job value"), { target: { value: "20000" } });
  expect(screen.getByText("$800,000")).toBeVisible();
  fireEvent.change(count, { target: { value: "0" } });
  expect(screen.getByText("$0")).toBeVisible();
});

it("opens with the comparison ad and connects the preview to qualification", () => {
  render(<Walkthrough />);
  expect(screen.getByText("Before")).toBeVisible();
  expect(screen.getByText("After")).toBeVisible();
  fireEvent.click(screen.getByLabelText("Next ad"));
  expect(screen.getByText("In-home measurements")).toBeVisible();
  fireEvent.click(screen.getByText("Ad copy"));
  expect(screen.getByText(/check your hinges/)).toBeVisible();
  fireEvent.click(screen.getByText("Get quote"));
  expect(screen.getByText("Do you own the home?")).toBeVisible();
});

it("uses the homeowner’s selected slot for the reminder preview", () => {
  render(<Walkthrough />);
  fireEvent.click(screen.getByRole("button", { name: /Book the estimate/ }));
  fireEvent.click(screen.getByText("Wednesday"));
  fireEvent.click(screen.getByText("11 AM"));
  fireEvent.click(screen.getByText("Preview reminders"));
  expect(screen.getByText(/Wednesday at 11 AM/)).toBeVisible();
});

it("opens the calendar and lets the visitor move between months", () => {
  render(<Workday />);
  fireEvent.click(screen.getByText("Open calendar"));
  expect(screen.getByText("June 2027")).toBeVisible();
  fireEvent.click(screen.getByLabelText("Next month"));
  expect(screen.getByText("July 2027")).toBeVisible();
});
