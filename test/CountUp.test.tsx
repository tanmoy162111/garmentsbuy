import { render, screen } from "@testing-library/react";
import { CountUp } from "@/components/ui/CountUp";

test("renders the final value and suffix", () => {
  render(<CountUp value={120} suffix="+" />);
  expect(screen.getByText(/120\+/)).toBeInTheDocument();
});
