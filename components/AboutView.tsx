"use client";

import Link from "next/link";
import { ArrowUpRight, Code2, GraduationCap, Palette } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { PageHeader } from "@/components/PageHeader";

export function AboutView() {
  const { lang } = useApp();
  const bn = lang === "bn";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={bn ? "প্রকল্প ও নির্মাতা" : "Project & creator"}
        title={bn ? "এই প্রকল্প সম্পর্কে" : "About this project"}
        subtitle={bn
          ? "পল-বুঙ্গি ব্যালেন্স শেখা, বোঝা ও অনুশীলনের জন্য তৈরি একটি ইন্টারঅ্যাকটিভ শিক্ষামূলক উদ্যোগ।"
          : "An interactive learning project designed to help HSC students understand and practise the Paul-Bunge balance."}
      />

      <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-7">
          <div className="flex items-center gap-2 text-accent">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em]">
              {bn ? "কেন তৈরি করা হয়েছে" : "Why it was made"}
            </span>
          </div>
          <h2 className="mt-4 text-xl font-semibold text-ink">
            {bn ? "শুধু পড়া নয়—নিজে করে শেখা।" : "Learn it. See it. Try it."}
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink-soft">
            {bn
              ? "পল-বুঙ্গি ব্যালেন্সের গঠন ও কার্যপ্রণালী অনেক সময় শুধু বইয়ের ছবি দেখে বোঝা কঠিন। এই ওয়েবসাইটে যন্ত্রের অংশগুলো দেখা, রাইডার সরানো, ভার্চুয়াল ওজন করা, সূত্র দিয়ে হিসাব করা এবং কুইজের মাধ্যমে অনুশীলন করা যায়।"
              : "Understanding the Paul-Bunge balance from a textbook diagram alone can be difficult. This website brings the instrument to life with an interactive model, virtual weighing, step-by-step calculations, a formula library and practice questions."}
          </p>
          <p className="mt-3 text-sm leading-7 text-ink-soft">
            {bn
              ? "বাংলাদেশের এইচএসসি পর্যায়ের শিক্ষার্থীদের কথা মাথায় রেখে ইংরেজি ও বাংলা—দুই ভাষায় শেখার সুবিধা রাখা হয়েছে।"
              : "The experience supports both English and Bangla, with Bangladesh HSC-level learners in mind."}
          </p>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-7">
          <div className="flex items-center gap-2 text-accent">
            <Code2 className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em]">
              {bn ? "নির্মাতার ক্রেডিট" : "Creator credit"}
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Jayed Kamal</h2>
          <p className="mt-1 text-sm font-medium text-muted">
            {bn ? "প্রকল্পের ধারণা, ডিজাইন ও নির্মাণ" : "Project concept, design & development"}
          </p>
          <p className="mt-4 text-sm leading-7 text-ink-soft">
            {bn
              ? "আমি একজন শিক্ষার্থী ও গ্রাফিক/ক্রিয়েটিভ ডিজাইনার। শেখার বিষয়গুলোকে সহজ, ব্যবহারযোগ্য ও দৃশ্যত পরিষ্কারভাবে উপস্থাপন করতে ভালোবাসি। এই প্রজেক্টটি সেই আগ্রহের একটি অংশ।"
              : "I’m a student and graphic/creative designer interested in making learning experiences clear, useful and visually engaging. This project brings that interest into an interactive chemistry resource."}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="https://jayed-kamal-portfolio.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
              {bn ? "পোর্টফোলিও" : "Portfolio"} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="https://github.com/jayedkamal8-design/paulbunge" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-7">
        <div className="flex items-center gap-2 text-accent">
          <Palette className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {bn ? "ক্রেডিট ও স্বচ্ছতা" : "Credits & transparency"}
          </span>
        </div>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          {bn
            ? "এই ওয়েবসাইটটি একটি স্বতন্ত্র শিক্ষামূলক প্রজেক্ট। পল-বুঙ্গি ব্যালেন্সের নাম ও ঐতিহাসিক পরিচিতি যন্ত্রটির বিষয়বস্তুকে নির্দেশ করে; এটি কোনো সরকারি বা NCTB-অনুমোদিত ওয়েবসাইট নয়।"
            : "This is an independent educational project. The Paul-Bunge balance name refers to the instrument being studied; this website is not an official government or NCTB publication."}
        </p>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-xs text-muted">
        <span>© {new Date().getFullYear()} Jayed Kamal</span>
        <Link href="/" className="font-medium text-ink-soft transition-colors hover:text-brand">
          {bn ? "ইন্টারঅ্যাকটিভ ল্যাবে ফিরে যাও" : "Back to the Interactive Lab"}
        </Link>
      </div>
    </div>
  );
}

export default AboutView;
