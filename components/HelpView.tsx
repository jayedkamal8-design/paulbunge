"use client";

import { Compass, Eye, HelpCircle, Keyboard, RotateCcw } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { HELP_SECTIONS } from "@/data/help";
import { SHOW_INTRO_EVENT } from "@/components/Onboarding";

export function HelpView() {
  const { t, lang } = useApp();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.help")}
        title={t("help.title")}
        subtitle={t("help.subtitle")}
        actions={
          <Button variant="secondary" onClick={() => window.dispatchEvent(new Event(SHOW_INTRO_EVENT))}>
            <Eye className="h-4 w-4" />
            {t("onboarding.reopen")}
          </Button>
        }
      />

      <div className="flex flex-col gap-4">
        {HELP_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h2 className="text-[17px] font-semibold leading-tight text-ink">{section.title[lang]}</h2>

            {section.paragraphs?.map((paragraph, index) => (
              <p key={index} className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                {paragraph[lang]}
              </p>
            ))}

            {section.steps ? (
              <ol className="mt-4 space-y-2.5">
                {section.steps.map((step, index) => (
                  <li key={index} className="flex gap-3 rounded-xl border border-line bg-surface-2/40 px-3 py-2.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[12px] font-semibold text-accent">
                      {index + 1}
                    </span>
                    <span className="text-[14px] leading-relaxed text-ink-soft">{step[lang]}</span>
                  </li>
                ))}
              </ol>
            ) : null}

            {section.bullets ? (
              <ul className="mt-4 space-y-2.5">
                {section.bullets.map((bullet, index) => (
                  <li key={index} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-soft">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{bullet[lang]}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {section.note ? (
              <div className="mt-4 flex gap-2.5 rounded-xl border border-accent/25 bg-accent-soft/50 px-3.5 py-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-[13.5px] leading-relaxed text-ink-soft">{section.note[lang]}</p>
              </div>
            ) : null}
          </section>
        ))}

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
          <h2 className="flex items-center gap-2 text-[17px] font-semibold text-ink">
            <Keyboard className="h-4 w-4 text-accent" />
            {t("help.shortcuts")}
          </h2>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            {(
              [
                { keys: "Tab", desc: t("help.shortcutTab") },
                { keys: "Enter / Space", desc: t("help.shortcutSelect") },
                { keys: "← / →", desc: t("help.shortcutArrows") },
                { keys: "Shift + ← / →", desc: t("help.shortcutShift") },
              ] as const
            ).map((item) => (
              <div key={item.keys} className="flex items-start gap-3 rounded-xl border border-line bg-surface-2/50 px-3 py-2.5">
                <dt className="shrink-0 rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[12px] font-semibold text-ink">
                  {item.keys}
                </dt>
                <dd className="text-[13px] leading-snug text-ink-soft">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface-2/50 px-5 py-4">
          <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft">
            <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {t("help.resetNote")}
          </p>
          <Button variant="ghost" size="sm" onClick={() => window.dispatchEvent(new Event(SHOW_INTRO_EVENT))}>
            <HelpCircle className="h-4 w-4" />
            {t("onboarding.reopen")}
          </Button>
        </section>
      </div>
    </div>
  );
}

export default HelpView;
