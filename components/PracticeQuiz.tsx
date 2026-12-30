"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleHelp, RotateCcw, Trophy, X } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { STATIC_QUESTIONS } from "@/data/quiz";
import { generateNumericalQuestions } from "@/lib/quiz";
import { cn } from "@/lib/cn";
import type { QuizQuestion } from "@/types";

type Mode = "all" | "concept" | "numeric";

interface AnswerRecord {
  question: QuizQuestion;
  selected: number;
  correct: boolean;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuiz(mode: Mode): QuizQuestion[] {
  const seedBase = Math.floor(Math.random() * 100_000) + 1;
  const concept = shuffle(STATIC_QUESTIONS);
  const numeric = shuffle(generateNumericalQuestions(8, seedBase));
  if (mode === "concept") return concept.slice(0, 10);
  if (mode === "numeric") return numeric.slice(0, 8);
  // mixed: alternate concept and numerical questions, 16 in total
  const mixed: QuizQuestion[] = [];
  const maxConcept = Math.min(8, concept.length);
  const maxNumeric = Math.min(8, numeric.length);
  for (let i = 0; i < Math.max(maxConcept, maxNumeric); i += 1) {
    if (i < maxConcept) mixed.push(concept[i]);
    if (i < maxNumeric) mixed.push(numeric[i]);
  }
  return mixed;
}

function badgeFor(question: QuizQuestion, t: (key: "practice.badgeConcept" | "practice.badgeNumeric" | "practice.badgeComponent") => string) {
  if (question.kind === "numeric") return { label: t("practice.badgeNumeric"), tone: "accent" as const };
  if (question.kind === "component") return { label: t("practice.badgeComponent"), tone: "brand" as const };
  return { label: t("practice.badgeConcept"), tone: "neutral" as const };
}

export function PracticeQuiz() {
  const { t, lang } = useApp();
  const [mode, setMode] = useState<Mode>("all");
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [records, setRecords] = useState<AnswerRecord[]>([]);

  const start = useCallback(
    (nextMode: Mode = mode) => {
      setMode(nextMode);
      setQuestions(buildQuiz(nextMode));
      setIndex(0);
      setSelected(null);
      setChecked(false);
      setRecords([]);
    },
    [mode],
  );

  const current = questions ? questions[index] : null;
  const finished = questions !== null && index >= questions.length;

  const score = useMemo(() => records.filter((record) => record.correct).length, [records]);

  const check = () => {
    if (!current || selected === null || checked) return;
    const correct = selected === current.correctIndex;
    setChecked(true);
    setRecords((previous) => [...previous, { question: current, selected, correct }]);
  };

  const next = () => {
    setIndex((value) => value + 1);
    setSelected(null);
    setChecked(false);
  };

  /* ----------------------------- setup screen ---------------------------- */
  if (!questions) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
        <PageHeader eyebrow={t("nav.practice")} title={t("practice.title")} subtitle={t("practice.subtitle")} />
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
          <h2 className="text-sm font-semibold text-ink">{t("practice.mode.all")}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(
              [
                { id: "all" as const, title: t("practice.mode.all"), count: 16 },
                { id: "concept" as const, title: t("practice.mode.concept"), count: 10 },
                { id: "numeric" as const, title: t("practice.mode.numeric"), count: 8 },
              ]
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => start(option.id)}
                className={cn(
                  "group rounded-xl border border-line bg-surface-2/50 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-soft",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-ink">{option.title}</span>
                  <span className="text-[11px] font-semibold tabular-nums text-muted">{option.count}</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-muted">
                  {option.id === "numeric"
                    ? t("practice.numericHint")
                    : option.id === "concept"
                      ? t("practice.conceptHint")
                      : t("practice.mixedHint")}
                </p>
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 text-[12px] text-muted">
            <CircleHelp className="h-4 w-4 text-accent" />
            {t("practice.hint")}
          </div>
        </div>
      </div>
    );
  }

  /* ----------------------------- result screen --------------------------- */
  if (finished) {
    const total = questions.length;
    const percent = Math.round((score / total) * 100);
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
        <PageHeader eyebrow={t("nav.practice")} title={t("practice.title")} />
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                <Trophy className="h-5 w-5 text-accent" />
                {t("practice.resultTitle")}
              </h2>
              <p className="mt-1 text-[14px] text-ink-soft">{t("practice.resultLine", { correct: score, total })}</p>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-semibold tabular-nums text-ink">{percent}%</span>
              <span className="text-sm text-muted">
                {score}/{total}
              </span>
            </div>
          </div>

          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>

          <ul className="mt-5 space-y-2">
            {records.map((record, recordIndex) => (
              <li
                key={`${record.question.id}-${recordIndex}`}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-surface-2/40 px-3 py-2 text-[13px]"
              >
                <span className={cn("mt-0.5 shrink-0", record.correct ? "text-ok" : "text-danger")}>
                  {record.correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                </span>
                <span className="flex-1 leading-snug text-ink-soft">{record.question.prompt[lang]}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={() => start(mode)}>
              <RotateCcw className="h-4 w-4" />
              {t("practice.restart")}
            </Button>
            <Button variant="secondary" onClick={() => setQuestions(null)}>
              {t("practice.changeMode")}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* ----------------------------- question screen ------------------------- */
  const badge = current ? badgeFor(current, t) : null;
  const progress = ((index + (checked ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.practice")}
        title={t("practice.title")}
        actions={
          <div className="flex items-center gap-2">
            <Chip tone="brand">
              {t("practice.score")}: {score}
            </Chip>
            <Button variant="ghost" size="sm" onClick={() => setQuestions(null)}>
              {t("practice.changeMode")}
            </Button>
          </div>
        }
      />

      <div className="mb-4">
        <div className="flex items-center justify-between text-[12px] text-muted">
          <span>{t("practice.question", { n: index + 1, total: questions.length })}</span>
          <span>{t("practice.answered")}: {records.length}</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-2">
          <motion.div className="h-full rounded-full bg-accent" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
        </div>
      </div>

      {current ? (
        <AnimatePresence mode="wait">
          <motion.article
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6"
          >
            <div className="flex items-center gap-2">
              {badge ? <Chip tone={badge.tone}>{badge.label}</Chip> : null}
            </div>

            <h2 className="mt-3 text-[17px] font-semibold leading-snug text-ink">{current.prompt[lang]}</h2>

            <ul className="mt-4 space-y-2">
              {current.options.map((option, optionIndex) => {
                const isSelected = selected === optionIndex;
                const isCorrect = optionIndex === current.correctIndex;
                const showResult = checked;
                return (
                  <li key={optionIndex}>
                    <button
                      type="button"
                      disabled={checked}
                      onClick={() => setSelected(optionIndex)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-[14px] leading-snug transition-all duration-150",
                        !showResult && isSelected && "border-accent bg-accent-soft text-ink",
                        !showResult && !isSelected && "border-line bg-surface text-ink-soft hover:border-accent/40 hover:bg-surface-2",
                        showResult && isCorrect && "border-ok/50 bg-ok-soft/70 text-ink",
                        showResult && isSelected && !isCorrect && "border-danger/50 bg-danger-soft text-ink",
                        showResult && !isCorrect && !isSelected && "border-line bg-surface text-muted",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold",
                          !showResult && isSelected && "border-accent bg-accent text-accent-ink",
                          !showResult && !isSelected && "border-line text-muted",
                          showResult && isCorrect && "border-ok bg-ok text-white",
                          showResult && isSelected && !isCorrect && "border-danger bg-danger text-white",
                          showResult && !isCorrect && !isSelected && "border-line text-muted",
                        )}
                      >
                        {showResult && isCorrect ? (
                          <Check className="h-3 w-3" />
                        ) : showResult && isSelected ? (
                          <X className="h-3 w-3" />
                        ) : (
                          String.fromCharCode(65 + optionIndex)
                        )}
                      </span>
                      <span className="flex-1">{option[lang]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <AnimatePresence>
              {checked ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "mt-4 rounded-xl border px-4 py-3",
                      selected === current.correctIndex ? "border-ok/40 bg-ok-soft/60" : "border-warn/40 bg-warn-soft/60",
                    )}
                  >
                    <div
                      className={cn(
                        "text-[13px] font-semibold",
                        selected === current.correctIndex ? "text-ok" : "text-warn",
                      )}
                    >
                      {selected === current.correctIndex ? t("practice.correct") : t("practice.wrong")}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                      <span className="font-semibold">{t("practice.explanation")}: </span>
                      {current.explanation[lang]}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {!checked ? (
                <Button onClick={check} disabled={selected === null}>
                  {t("practice.submit")}
                </Button>
              ) : (
                <Button onClick={next}>
                  {index + 1 >= questions.length ? t("practice.finish") : t("practice.next")}
                </Button>
              )}
              {!checked && selected === null ? <span className="text-[12px] text-muted">{t("practice.selectOption")}</span> : null}
            </div>
          </motion.article>
        </AnimatePresence>
      ) : null}
    </div>
  );
}

export default PracticeQuiz;