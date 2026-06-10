import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HeroVideo } from "@/components/home/HeroVideo";

test("opens and closes the showreel modal", async () => {
  const user = userEvent.setup();
  render(<HeroVideo />);
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(screen.getByRole("button", { name: /watch film/i }));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /close/i }));
  expect(screen.queryByRole("dialog")).toBeNull();
});
