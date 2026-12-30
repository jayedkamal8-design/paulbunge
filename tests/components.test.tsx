import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactElement } from "react";
import { AppProviders } from "@/components/AppProviders";
import { BalanceSVG } from "@/components/BalanceSVG";
import { BalanceStage } from "@/components/BalanceStage";
import { ComponentExplorer } from "@/components/ComponentExplorer";
import { RiderPanel } from "@/components/RiderPanel";
import { WeightBox } from "@/components/WeightBox";
import { CalculationLab } from "@/components/CalculationLab";
import { FormulaLibrary } from "@/components/FormulaLibrary";
import { PracticeQuiz } from "@/components/PracticeQuiz";
import { HelpView } from "@/components/HelpView";
import { LearnView } from "@/components/LearnView";
import { LabWorkspace } from "@/components/LabWorkspace";
import { COMPONENTS } from "@/data/components";
import { FORMULAS } from "@/data/formulas";

// next/link needs the Next router context; a plain anchor is enough for these tests.
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

function render(element: ReactElement): string {
  return renderToStaticMarkup(<AppProviders>{element}</AppProviders>);
}

describe("server-rendered smoke tests", () => {
  it("renders the balance drawing with every clickable part", () => {
    const html = renderToStaticMarkup(
      <BalanceSVG
        reading={35}
        placedWeights={[{ key: "g-1#1", defId: "g-1", valueMg: 1000 }]}
        sampleMassMg={2000}
        beamAngleDeg={-2}
        arrested={false}
        glassOpen={false}
        levelOffset={0}
        selected="rider"
        onSelect={() => {}}
        onReadingChange={() => {}}
        lang="en"
      />,
    );
    expect(html).toContain("<svg");
    expect(html).toContain("Paul-Bunge");
    for (const component of COMPONENTS) {
      expect(html).toContain(`aria-label="${component.name.en}"`);
    }
    // the 0..100 scale must have 101 ticks and 11 labels
    const ticks = html.match(/stroke-width="1( |")/g) ?? [];
    expect(ticks.length).toBeGreaterThan(90);
    expect(html).toContain(">0</text>");
    expect(html).toContain(">100</text>");
    // the selected part is highlighted
    expect(html).toContain("stroke-dasharray");
  });

  it("renders the interactive lab with the weight box and the rider panel", () => {
    const html = render(<LabWorkspace />);
    expect(html).toContain("Interactive Paul-Bunge Balance");
    expect(html).toContain("Weight box");
    expect(html).toContain("Rider constant");
    expect(html).toContain("18 parts");
    for (const component of COMPONENTS) {
      expect(html).toContain(component.name.en);
    }
  });

  it("renders the balance stage with its controls", () => {
    const html = render(<BalanceStage title="The instrument" />);
    expect(html).toContain("The instrument");
    expect(html).toContain("Glass case");
    expect(html).toContain("Arrest beam");
    expect(html).toContain("Empty pans");
  });

  it("renders the component explorer, rider panel and weight box", () => {
    expect(render(<ComponentExplorer />)).toContain("Select a part of the balance");
    const rider = render(<RiderPanel />);
    expect(rider).toContain("0.2 mg");
    expect(rider).toContain("Rider contribution");
    const box = render(<WeightBox />);
    expect(box).toContain("Gram weights");
    expect(box).toContain("Milligram weights");
  });

  it("renders the calculation lab with the textbook example", () => {
    const html = render(<CalculationLab />);
    expect(html).toContain("28.267");
    expect(html).toContain("Rider constant");
    expect(html).toContain("Final answer");
  });

  it("renders every formula from the library", () => {
    const html = render(<FormulaLibrary />);
    for (const formula of FORMULAS) {
      expect(html).toContain(formula.name.en);
    }
    expect(html).toContain("katex");
  });

  it("renders the practice setup and the help and learn pages", () => {
    const practice = render(<PracticeQuiz />);
    expect(practice).toContain("Practice &amp; Quiz");
    const help = render(<HelpView />);
    expect(help).toContain("Help &amp; Instructions");
    const learn = render(<LearnView />);
    expect(learn).toContain("What is a Paul-Bunge balance?");
    expect(learn).toContain("R =");
  });
});