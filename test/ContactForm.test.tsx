import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/contact/ContactForm";

test("shows validation errors when submitting empty, then success when filled", async () => {
  const user = userEvent.setup();
  render(<ContactForm />);
  await user.click(screen.getByRole("button", { name: /send inquiry/i }));
  expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();

  await user.type(screen.getByLabelText(/name/i), "Jane Buyer");
  await user.type(screen.getByLabelText(/email/i), "jane@brand.com");
  await user.type(screen.getByLabelText(/message/i), "We need 20k polos.");
  await user.click(screen.getByRole("button", { name: /send inquiry/i }));
  expect(await screen.findByText(/thank you/i)).toBeInTheDocument();
});
