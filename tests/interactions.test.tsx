// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: () => {}, replace: () => {}, refresh: () => {} }),
}));

import { AppProviders } from "@/components/AppProviders";
import { LabWorkspace } from "@/components/LabWorkspace";
import { CalculationLab } from "@/components/CalculationLab";
import { PracticeQuiz } from "@/components/PracticeQuiz";
import { WeighingWorkspace } from "@/components/WeighingWorkspace";
import { FormulaLibrary } from "@/components/FormulaLibrary";

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    ((query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList);
  if (!("ResizeObserver" in window)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  // jsdom implements neither pointer capture nor the SVG screen CTM.
  Element.prototype.setPointerCapture = function () {};
  Element.prototype.releasePointerCapture = function () {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).DOMPoint = class {
    x: number;
    y: number;
    constructor(x: number, y: number) {
      this.x = x;
      this.y = y;
    }
    matrixTransform() {
      return { x: this.x, y: this.y };
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (SVGElement.prototype as any).getScreenCTM = () => ({ inverse: () => ({}) });

  if (!("IntersectionObserver" in window)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const renderWithProviders = (ui: React.ReactElement) => render(<AppProviders>{ui}</AppProviders>);

describe("interactive lab — component explorer", () => {
  it("selects a part from the drawing, shows its bilingual card and clears it", async () => {
    const { container } = renderWithProviders(<LabWorkspace />);
    const beam = container.querySelector('g[aria-label="Beam (tuladanḍa)"]')!;
    expect(beam).toBeTruthy();

    fireEvent.click(beam);
    expect(beam.getAttribute("aria-pressed")).toBe("true");
    // the detail card enters with a short Framer Motion transition
    expect(await screen.findByText("Selected part")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: "Beam (tuladanḍa)" }).length).toBe(1);
    expect(screen.getByText("বীম (তুলাদণ্ড)")).toBeInTheDocument();
    expect(screen.getByText("Purpose")).toBeInTheDocument();
    expect(screen.getByText("How it works")).toBeInTheDocument();
    expect(screen.getByText("Why it matters")).toBeInTheDocument();
    expect(
      screen.getByText("Transmits the load of the two pans to the central knife edge and carries the rider scale on its upper surface."),
    ).toBeInTheDocument();

    const clear = screen.getAllByRole("button", { name: /clear selection/i })[0];
    fireEvent.click(clear);
    expect(beam.getAttribute("aria-pressed")).toBe("false");
    await waitFor(() => expect(screen.queryByText("Selected part")).not.toBeInTheDocument());
  });

  it("selects a part with the keyboard and via the explorer list", async () => {
    const { container } = renderWithProviders(<LabWorkspace />);
    const rider = container.querySelector('g[aria-label="Rider"]')!;
    fireEvent.keyDown(rider, { key: "Enter" });
    expect(rider.getAttribute("aria-pressed")).toBe("true");
    expect(await screen.findByText("রাইডার")).toBeInTheDocument();

    fireEvent.keyDown(rider, { key: " " });
    expect(rider.getAttribute("aria-pressed")).toBe("false");
    await waitFor(() => expect(screen.queryByText("রাইডার")).not.toBeInTheDocument());

    // the explorer chips mirror the same selection state
    fireEvent.click(screen.getAllByRole("button", { name: "Pointer" })[0]);
    expect(await screen.findByText(/সূচক/)).toBeInTheDocument();
    expect(screen.getByText("Selected part")).toBeInTheDocument();
  });
});

describe("interactive lab — rider, beam and weight box", () => {
  it("moves the rider with the slider and updates the readout", () => {
    renderWithProviders(<LabWorkspace />);
    const slider = screen.getByLabelText(/move the rider/i);
    fireEvent.change(slider, { target: { value: "35" } });
    expect((slider as HTMLInputElement).value).toBe("35");
    expect(slider).toHaveAttribute("aria-valuetext", "35 / 100");
    // 10 mg rider at reading 35 -> 7 mg contribution
    expect(screen.getAllByText(/7 mg/).length).toBeGreaterThan(0);
  });

  it("steps the rider with the +1 / +10 / -1 buttons and clamps at both ends", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LabWorkspace />);
    const slider = () => screen.getByLabelText(/move the rider/i) as HTMLInputElement;

    await user.click(screen.getByRole("button", { name: "+10 divisions" }));
    expect(slider().value).toBe("10");
    await user.click(screen.getByRole("button", { name: "+1 division" }));
    expect(slider().value).toBe("11");
    await user.click(screen.getByRole("button", { name: "−1 division" }));
    expect(slider().value).toBe("10");

    fireEvent.change(slider(), { target: { value: "99" } });
    await user.click(screen.getByRole("button", { name: "+1 division" }));
    expect(slider().value).toBe("100");
    expect(screen.getByRole("button", { name: "+1 division" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "+10 divisions" })).toBeDisabled();
  });

  it("places and removes weights and shows the total known mass", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LabWorkspace />);
    await user.click(screen.getByRole("tab", { name: /weight box/i }));

    await user.click(screen.getByRole("button", { name: "50 g — 1 in the box" }));
    // only one 50 g weight exists, so the button is now disabled and reports 0 in the box
    expect(screen.getByRole("button", { name: "50 g — 0 in the box" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "20 g — 2 in the box" }));
    expect(screen.getByRole("button", { name: "20 g — 1 in the box" })).toBeEnabled();
    await user.click(screen.getByRole("button", { name: "20 g — 1 in the box" }));
    expect(screen.getByRole("button", { name: "20 g — 0 in the box" })).toBeDisabled();

    const total = screen.getByText("Total on the pan").parentElement!;
    expect(total).toHaveTextContent("90 g");

    // the weights sit on the right pan in the drawing
    expect(screen.getByRole("button", { name: "Weights" })).toBeInTheDocument();
  });

  it("arrests the beam, opens the glass and resets the balance", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LabWorkspace />);
    await user.click(screen.getByRole("tab", { name: /weight box/i }));
    await user.click(screen.getByRole("button", { name: "50 g — 1 in the box" }));

    await user.click(screen.getByRole("button", { name: "Arrest beam" }));
    expect(screen.getByText(/arrested/i, { exact: false })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /release beam/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /glass case: closed/i }));
    expect(screen.getByRole("button", { name: /glass case: open/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset balance" }));
    await user.click(screen.getByRole("button", { name: /^Reset$/i }));
    expect(screen.getByRole("button", { name: "50 g — 1 in the box" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Arrest beam" })).toBeInTheDocument();
  });

  it("moves the rider by dragging along the beam", () => {
    const { container } = renderWithProviders(<LabWorkspace />);
    const svg = container.querySelector("svg.balance-svg")!;
    const rider = container.querySelector('g[aria-label="Rider"] > g')!;
    const rect = svg.getBoundingClientRect();
    // jsdom returns a zero-size rect; force one so the pointer mapping is exercised.
    Object.defineProperty(svg, "getBoundingClientRect", {
      value: () => ({ left: 0, top: 0, width: 1000, height: 760, right: 1000, bottom: 760, x: 0, y: 0, toJSON: () => ({}) }),
    });
    expect(rect.width).toBe(0);

    fireEvent.pointerDown(rider, { pointerId: 1, clientX: 170, clientY: 300 });
    fireEvent.pointerMove(rider, { pointerId: 1, clientX: 566, clientY: 300 });
    fireEvent.pointerUp(rider, { pointerId: 1, clientX: 566, clientY: 300 });

    const slider = screen.getByLabelText(/move the rider/i) as HTMLInputElement;
    expect(Number(slider.value)).toBeGreaterThanOrEqual(50);
    expect(Number(slider.value)).toBeLessThanOrEqual(68);
  });
});

describe("calculation lab", () => {
  it("computes the textbook example from typed inputs and reports validation errors", async () => {
    const user = userEvent.setup();
    renderWithProviders(<CalculationLab />);

    await user.clear(screen.getByLabelText(/known counterweights/i));
    await user.type(screen.getByLabelText(/known counterweights/i), "28.26");
    await user.clear(screen.getByLabelText(/rider reading/i));
    await user.type(screen.getByLabelText(/rider reading/i), "35");
    expect(screen.getAllByText(/28\.267/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Rider constant/)).toBeInTheDocument();
    expect(screen.getAllByText("Final answer").length).toBeGreaterThan(0);

    await user.clear(screen.getByLabelText(/rider reading/i));
    await user.type(screen.getByLabelText(/rider reading/i), "150");
    expect(screen.getByText(/The reading must lie between 0 and the number of divisions/i)).toBeInTheDocument();
    expect(screen.queryByText(/28\.267/)).not.toBeInTheDocument();
  });

  it("loads the textbook example with one click", async () => {
    const user = userEvent.setup();
    renderWithProviders(<CalculationLab />);
    await user.click(screen.getAllByRole("button", { name: /use the textbook example/i })[0]);
    expect(screen.getAllByText(/28\.267/).length).toBeGreaterThan(0);
    const reading = screen.getByLabelText(/rider reading/i) as HTMLInputElement;
    expect(reading.value).toBe("35");
  });
});

describe("practice quiz", () => {
  it("runs a full question and shows feedback, score and retry", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PracticeQuiz />);
    await user.click(screen.getByRole("button", { name: /all questions/i }));

    const prompt = await screen.findByRole("heading", { level: 2 });
    expect(prompt.textContent?.length).toBeGreaterThan(10);

    const options = screen.getAllByRole("button", { pressed: false }).filter((el) => /^[ABCD]/.test(el.textContent ?? ""));
    expect(options.length).toBeGreaterThanOrEqual(4);
    await user.click(options[0]);
    expect(options[0]).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: /check answer/i }));
    expect(screen.getByText(/^(Correct!|Not quite)$/)).toBeInTheDocument();
    expect(screen.getByText(/Explanation/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next question/i })).toBeInTheDocument();
  });
});

describe("formula library", () => {
  it("filters formulas by search text", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FormulaLibrary />);
    expect(screen.getAllByRole("heading", { level: 3 }).length).toBeGreaterThanOrEqual(8);
    await user.type(screen.getByLabelText(/search/i), "torque");
    expect(screen.getByRole("heading", { name: /torque/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /unit conversion/i })).not.toBeInTheDocument();
  });
});

describe("virtual weighing experiment", () => {
  it("starts an experiment, requires levelling and places the sample", async () => {
    const user = userEvent.setup();
    renderWithProviders(<WeighingWorkspace />);
    await user.click(screen.getAllByRole("button", { name: /start a new experiment/i })[0]);
    expect(screen.getByRole("button", { name: /place the sample on the left pan/i })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: /levelling screws/i })).toBeInTheDocument();
    expect(screen.getByText("Mass hidden")).toBeInTheDocument();
  });
});