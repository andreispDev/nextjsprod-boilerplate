import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import ErrorPage from "./error";

it("retries without showing the error's details", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const retry = vi.fn();
  render(<ErrorPage error={new Error("secret detail")} retry={retry} />);

  expect(screen.getByRole("heading")).toHaveTextContent("Something went wrong");
  expect(screen.queryByText(/secret detail/)).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(retry).toHaveBeenCalledOnce();
});
