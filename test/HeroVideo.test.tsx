import { render, screen } from "@testing-library/react";
import { HeroVideo } from "@/components/home/HeroVideo";
import { BRAND } from "@/lib/content";

test("renders the autoplay video hero with no watch-film control", () => {
  const { container } = render(<HeroVideo />);
  // Headline is present.
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(BRAND.tagline);
  // The background video autoplays and loops.
  const video = container.querySelector("video");
  expect(video).toBeInTheDocument();
  expect(video).toHaveAttribute("autoplay");
  expect(video).toHaveAttribute("loop");
  // The "Watch film" button and its modal are gone.
  expect(screen.queryByRole("button", { name: /watch film/i })).toBeNull();
  expect(screen.queryByRole("dialog")).toBeNull();
});
