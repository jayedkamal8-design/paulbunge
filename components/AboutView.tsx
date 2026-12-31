"use client";

import Link from "next/link";
import { ArrowUpRight, Code2, GraduationCap, Heart, Palette } from "lucide-react";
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
              {bn ? "নির্মাতার পরিচিতি" : "Meet the creator"}
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Jayed Kamal Chowdhury</h2>
          <p className="mt-1 text-sm font-medium text-muted">
            {bn ? "শিক্ষার্থী, নটর ডেম কলেজ" : "Student at Notre Dame College"}
          </p>
          <p className="mt-4 text-sm leading-7 text-ink-soft">
            {bn
              ? "আমি জায়েদ কামাল চৌধুরী, নটর ডেম কলেজের একজন শিক্ষার্থী। ডিজাইন ও প্রযুক্তির প্রতি আগ্রহ থেকে এমন ডিজিটাল অভিজ্ঞতা তৈরি করতে ভালো লাগে, যা শেখাকে আরও সহজ, পরিষ্কার ও আকর্ষণীয় করে। এই প্রজেক্টটি সেই আগ্রহেরই একটি উদ্যোগ।"
              : "I’m Jayed Kamal Chowdhury, a student at Notre Dame College. I’m interested in design and technology, especially creating digital experiences that make learning clearer, more useful and engaging. This project is one way I bring those interests together."}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="https://jayedverse.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
              {bn ? "পোর্টফোলিও" : "Portfolio"} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="https://web.facebook.com/jayed.kamal.5" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
              Facebook <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="https://github.com/jayedkamal8-design/paulbunge" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-7">
        <div className="flex items-center gap-2 text-accent">
          <Heart className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {bn ? "এক কাপ চা দিয়ে সহায়তা করুন" : "Support the project"}
          </span>
        </div>
        <h2 className="mt-3 text-xl font-semibold text-ink">
          {bn ? "আপনার সহায়তা ভবিষ্যৎ উন্নয়নে কাজে লাগবে।" : "Help keep the project improving."}
        </h2>
        <p className="mt-2 text-sm leading-7 text-ink-soft">
          {bn
            ? "এই প্রজেক্টটি MIT লাইসেন্সের অধীনে সবার জন্য উন্মুক্ত ও বিনামূল্যে ব্যবহারযোগ্য। চাইলে ভবিষ্যৎ উন্নয়নে সহায়তা হিসেবে ৫০ টাকার এক কাপ চায়ের সমপরিমাণ অবদান রাখতে পারেন। এটি সম্পূর্ণ ঐচ্ছিক—কোড ব্যবহার বা নিজের ওয়েবসাইটে যুক্ত করার জন্য কোনো অর্থ দিতে হবে না।"
            : "This project is open for everyone to use under the MIT License. If it has been useful, you can optionally support future improvements with a ৳50 cup-of-tea contribution. Support is entirely optional—there is no payment required to use the code or add it to your own website."}
        </p>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          {bn
            ? "সহায়তার পদ্ধতি জানতে Facebook-এ যোগাযোগ করুন। ব্যক্তিগত পেমেন্ট নম্বর প্রকাশ্যে দেওয়া হয়নি।"
            : "For support details, reach out through Facebook. Personal payment details are not published on this page."}
        </p>
        <a href="https://web.facebook.com/jayed.kamal.5" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
          {bn ? "যোগাযোগ করুন" : "Contact about supporting"} <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </section>

      <section className="mt-5 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-7">
        <div className="flex items-center gap-2 text-accent">
          <Palette className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {bn ? "ওপেন সোর্স ও স্বচ্ছতা" : "Open source & transparency"}
          </span>
        </div>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          {bn
            ? "এই ওয়েবসাইটটি একটি স্বতন্ত্র শিক্ষামূলক প্রজেক্ট এবং MIT লাইসেন্সের অধীনে ওপেন সোর্স। আপনি এটি কপি, পরিবর্তন ও নিজের ওয়েবসাইটে প্রকাশ করতে পারবেন—লাইসেন্স ও কপিরাইট নোটিশ সংরক্ষণ করে। এটি কোনো সরকারি বা NCTB-অনুমোদিত ওয়েবসাইট নয়।"
            : "This is an independent educational project released as open source under the MIT License. You may copy, modify and deploy it on your own website, provided you retain the license and copyright notice. It is not an official government or NCTB publication."}
        </p>
        <a href="https://github.com/jayedkamal8-design/paulbunge" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink">
          {bn ? "সোর্স কোড দেখুন" : "View source code"} <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-xs text-muted">
        <span>© {new Date().getFullYear()} Jayed Kamal Chowdhury</span>
        <Link href="/" className="font-medium text-ink-soft transition-colors hover:text-brand">
          {bn ? "ইন্টারঅ্যাকটিভ ল্যাবে ফিরে যাও" : "Back to the Interactive Lab"}
        </Link>
      </div>
    </div>
  );
}

export default AboutView;
