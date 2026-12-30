"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Lightbulb } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Math as Tex } from "@/components/ui/Math";
import { LEARN_GROUPS } from "@/data/content";

export function LearnView() {
  const { t, lang } = useApp();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.learn")}
        title={t("nav.learn")}
        subtitle={t("learn.subtitle")}
        actions={
          <Link href="/">
            <Button>
              {t("learn.openLab")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <nav aria-label={t("nav.learn")} className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
            <h2 className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-muted">
              <BookOpen className="h-3.5 w-3.5" />
              {t("learn.contents")}
            </h2>
            <ul className="mt-3 space-y-1">
              {LEARN_GROUPS.map((group) => (
                <li key={group.id}>
                  <a href={`#${group.id}`} className="block rounded-lg px-2 py-1.5 text-[13px] leading-snug text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
                    {group.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="flex flex-col gap-8">
          {LEARN_GROUPS.map((group, groupIndex) => (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-semibold leading-tight text-ink sm:text-[24px]">{group.title[lang]}</h2>
              </div>

              <div className="mt-4 flex flex-col gap-4">
                {group.sections.map((section) => (
                  <article key={section.id} id={section.id} className="scroll-mt-24 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
                    <h3 className="text-[15px] font-semibold text-ink">{section.title[lang]}</h3>

                    {section.paragraphs?.map((paragraph, index) => (
                      <p key={index} className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">
                        {paragraph[lang]}
                      </p>
                    ))}

                    {section.tex ? (
                      <div className="mt-4 overflow-x-auto rounded-xl bg-surface-2/70 px-4 py-3 text-center">
                        <Tex block tex={section.tex} />
                      </div>
                    ) : null}

                    {section.facts ? (
                      <dl className="mt-4 grid gap-2 sm:grid-cols-2">
                        {section.facts.map((fact, index) => (
                          <div key={index} className="rounded-xl border border-line bg-surface-2/50 px-3 py-2.5">
                            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">{fact.term[lang]}</dt>
                            <dd className="mt-0.5 text-[13.5px] leading-snug text-ink-soft">{fact.value[lang]}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    {section.bullets ? (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((bullet, index) => (
                          <li key={index} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-soft">
                            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{bullet[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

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

                    {section.note ? (
                      <div className="mt-4 flex gap-2.5 rounded-xl border border-accent/25 bg-accent-soft/50 px-3.5 py-3">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <p className="text-[13.5px] leading-relaxed text-ink-soft">{section.note[lang]}</p>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}

          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-5 shadow-soft">
            <p className="flex-1 text-[14px] leading-relaxed text-ink-soft">{t("learn.cta")}</p>
            <Link href="/">
              <Button>
                {t("learn.openLab")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearnView;