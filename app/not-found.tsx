import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-start gap-5 px-4 py-16 sm:px-6">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">404</span>
      <h1 className="text-2xl font-semibold leading-tight text-ink sm:text-[30px]">
        This page is not on the balance beam
      </h1>
      <p className="text-[15px] leading-relaxed text-muted">
        পল-বুঙ্গি ব্যালেন্সের কোনো অংশ নয়। The address you followed does not exist. Return to the
        interactive lab and start weighing.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-medium text-brand-ink transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back to the lab
        </Link>
        <Link
          href="/learn"
          className="inline-flex h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Learn the instrument
        </Link>
      </div>
    </div>
  );
}