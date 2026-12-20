import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.scrollTo = jest.fn();
});

test("renders Kaysar Shop landing page with MAD prices and order steps", () => {
  render(<App />);
  expect(screen.getByText("KAYSAR SHOP")).toBeInTheDocument();
  expect(screen.getByText("COBALT VELOCITY R1")).toBeInTheDocument();
  expect(screen.getByText("2 390 MAD")).toBeInTheDocument();
  expect(screen.getByText("Choisir l'article")).toBeInTheDocument();
  expect(screen.getByText("Contacter sur WhatsApp")).toBeInTheDocument();
  expect(screen.getByText("Livraison max 48h")).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: "QR Code WhatsApp Kaysar Shop" })
  ).toBeInTheDocument();
  expect(screen.getByText("Velocity Marathon X")).toBeInTheDocument();
  expect(screen.getByText("Kaysar Pulse HIIT")).toBeInTheDocument();
  expect(screen.getByText("Geneva Knit Runner")).toBeInTheDocument();
});

test("filters products by discipline", () => {
  render(<App />);

  const filterGroup = screen.getByRole("group", { name: "Filtrer par sport" });
  const runningButton = filterGroup.querySelector("button:nth-child(2)");
  fireEvent.click(runningButton);

  expect(screen.getByText("Alpine Grip Pro")).toBeInTheDocument();
  expect(screen.getByText("Velocity Marathon X")).toBeInTheDocument();
  expect(screen.queryByText("Apex Core Lift")).not.toBeInTheDocument();
  expect(screen.queryByText("Zurich Court Low")).not.toBeInTheDocument();
});

test("opens WhatsApp unavailable popup when clicking Commander or QR button", () => {
  render(<App />);

  fireEvent.click(
    screen.getAllByRole("button", { name: /Ouvrir WhatsApp/i })[0]
  );
  expect(
    screen.getByText("Commande WhatsApp disponible ultérieurement")
  ).toBeInTheDocument();

  const closeButtons = screen.getAllByRole("button", { name: "Fermer" });
  fireEvent.click(closeButtons[closeButtons.length - 1]);
  expect(
    screen.queryByText("Commande WhatsApp disponible ultérieurement")
  ).not.toBeInTheDocument();
});

test("switches language between French and Arabic with RTL", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "AR" }));
  expect(document.documentElement.dir).toBe("rtl");
  expect(document.documentElement.lang).toBe("ar");
  expect(screen.getByText("كيف تطلب في 3 خطوات")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "FR" }));
  expect(document.documentElement.dir).toBe("ltr");
  expect(document.documentElement.lang).toBe("fr");
  expect(screen.getByText("Comment commander en 3 étapes")).toBeInTheDocument();
});

test("toggles between dark mode and light mode", () => {
  render(<App />);
  expect(document.documentElement.classList.contains("dark")).toBe(false);

  fireEvent.click(screen.getByRole("button", { name: "Passer en mode sombre" }));
  expect(document.documentElement.classList.contains("dark")).toBe(true);

  fireEvent.click(screen.getByRole("button", { name: "Passer en mode clair" }));
  expect(document.documentElement.classList.contains("dark")).toBe(false);
});

test("does not render cart and toggles mobile menu", () => {
  render(<App />);
  expect(screen.queryByText(/PANIER/i)).not.toBeInTheDocument();

  const menuBtn = screen.getByRole("button", { name: "Ouvrir le menu" });
  fireEvent.click(menuBtn);
  expect(
    screen.getByRole("navigation", { name: "Navigation mobile" })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Fermer le menu" }));
  expect(
    screen.queryByRole("navigation", { name: "Navigation mobile" })
  ).not.toBeInTheDocument();
});

test("opens product detail page, selects size, and triggers WhatsApp modal", () => {
  render(<App />);

  const detailButtons = screen.getAllByRole("button", { name: "Détails" });
  fireEvent.click(detailButtons[0]);

  expect(screen.getByText("Spécifications & Ingénierie")).toBeInTheDocument();
  expect(screen.getByText("RÉF. KS-AGP-01")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "43" }));
  fireEvent.click(
    screen.getByRole("button", { name: /Commander sur WhatsApp/i })
  );

  expect(
    screen.getByText("Commande WhatsApp disponible ultérieurement")
  ).toBeInTheDocument();
  expect(screen.getByText(/Pointure: 43/i)).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("button", { name: "Fermer" })[0]);
  fireEvent.click(
    screen.getByRole("button", { name: /Retour au catalogue/i })
  );
  expect(screen.getByText("Sorties par discipline")).toBeInTheDocument();
});
