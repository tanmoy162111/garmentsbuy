import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navbar } from "@/components/layout/Navbar";
import { CartProvider } from "@/lib/cart/CartContext";

test("mobile menu toggles open and shows nav links", async () => {
  const user = userEvent.setup();
  render(<CartProvider><Navbar /></CartProvider>);
  const toggle = screen.getByRole("button", { name: /open menu/i });
  await user.click(toggle);
  expect(screen.getByRole("button", { name: /close menu/i })).toBeInTheDocument();
  expect(screen.getAllByText("Quality & Compliance").length).toBeGreaterThan(0);
});
