import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("birthday experience", () => {
  it("opens from the gift gate into the birthday landing page", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("button", { name: /open devid's gift/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /open devid's gift/i }));

    expect(
      await screen.findByRole("heading", { level: 1, name: /happy birthday devid seaman/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /devid photo carousel/i })).toBeInTheDocument();
    expect(screen.getAllByRole("img", { name: /devid birthday portrait/i })).toHaveLength(3);
  });

  it("shows gallery imagery and triggers the finale state", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /open devid's gift/i }));

    const gallery = await screen.findByRole("region", { name: /neon memory gallery/i });
    expect(within(gallery).getAllByRole("img")).toHaveLength(3);

    await user.click(screen.getByRole("button", { name: /celebrate devid/i }));

    expect(screen.getByText(/stage lights unlocked/i)).toBeInTheDocument();
  });
});
