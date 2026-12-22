import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import NoticeBanner from "@/components/NoticeBanner";

const renderBanner = () =>
  render(
    <MemoryRouter>
      <NoticeBanner />
    </MemoryRouter>,
  );

describe("NoticeBanner", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("opens the notice only from the CTA and keeps backup WhatsApp hidden", async () => {
    renderBanner();

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText(/WhatsApp de respaldo/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ver aviso" }));

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Escríbenos por Signal", { exact: true })).toBeInTheDocument();
    expect(within(dialog).queryByText(/WhatsApp de respaldo/i)).not.toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Entendido, continuar al sitio" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
