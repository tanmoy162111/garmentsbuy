import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { BrandBadge } from "@/components/ui/BrandBadge";

describe("BrandBadge", () => {
  it("renders the brand name and circular tagline", () => {
    render(<BrandBadge />);
    expect(screen.getByText("Woolberry Tex")).toBeInTheDocument();
    expect(
      screen.getAllByText(/WHERE QUALITY MEETS GLOBAL FASHION/i).length
    ).toBeGreaterThan(0);
  });
});
