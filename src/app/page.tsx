"use client";

import type { NextPage } from "next";
import Link from "next/link";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const { fontFamily } = loadFont();

const LandingPage: NextPage = () => {
  return (
    <div
      className="bg-[#0f1015] min-h-screen text-slate-100 overflow-hidden selection:bg-emerald-500/30"
      style={{ fontFamily }}
    >
      {/* Human-Centric Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-indigo-600/10 blur-[150px] rounded-full" />
      </div>

      <nav className="relative z-10 max-w-7xl mx-auto px-8 py-10 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)]" />
          <div className="text-2xl font-black tracking-tight text-white">
            রিমোভাইরাল <span className="text-emerald-500">.</span>
          </div>
        </div>
        <div className="hidden md:flex gap-10 items-center font-bold text-slate-400">
          <Link
            href="#features"
            className="hover:text-emerald-400 transition-all"
          >
            ফিচারসমূহ
          </Link>
          <Link
            href="#templates"
            className="hover:text-emerald-400 transition-all"
          >
            টেমপ্লেট
          </Link>
          <Link
            href="/editor"
            className="group relative px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl backdrop-blur-2xl border border-white/10 transition-all overflow-hidden"
          >
            <span className="relative z-10">শুরু করুন</span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 opacity-0 group-hover:opacity-100 transition-all" />
          </Link>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        {/* Hero Section */}
        <div className="text-center max-w-5xl mx-auto">
          <div className="mb-10 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-sm font-black uppercase tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.1)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            ভবিষ্যতের ভিডিও জেনারেশন প্ল্যাটফর্ম
          </div>

          <h1 className="text-[70px] md:text-[90px] font-black leading-[1.1] mb-10 tracking-tight text-white">
            কোনো এডিটিং ছাড়াই তৈরি করুন <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400">
              প্রফেশনাল সোশ্যাল ভিডিও
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 mb-14 max-w-3xl mx-auto font-medium leading-relaxed">
            আপনার টেক্সট বা ডেটাকে নিমেষেই একটি হাই-কোয়ালিটি ভিডিওতে রূপান্তর
            করুন। <br className="hidden md:block" />
            কোনো আগের অভিজ্ঞতা বা টেকনিক্যাল স্কিল ছাড়াই।
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link
              href="/editor"
              className="group relative px-12 py-6 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-[2rem] text-2xl font-black transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(16,185,129,0.3)]"
            >
              ফ্রি ট্রায়াল শুরু করুন
            </Link>
            <Link
              href="#demo"
              className="px-10 py-6 text-xl font-bold text-slate-200 hover:text-white transition-all underline decoration-emerald-500/30 underline-offset-8"
            >
              কিভাবে কাজ করে দেখুন
            </Link>
          </div>
        </div>

        {/* Human-Centric Feature Section */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "জিরো এডিটিং স্কিল",
              desc: "আমরা সব টেকনিক্যাল কাজ করে দিই। আপনি কেবল আপনার আইডিয়া প্রকাশ করুন।",
              icon: "✨",
              color: "from-emerald-500/20",
            },
            {
              title: "সবার জন্য সহজ",
              desc: "ইউটিউব, ফেসবুক বা টিকটকের জন্য ভার্টিকাল ভিডিও তৈরি করুন এক ক্লিকেই।",
              icon: "📱",
              color: "from-blue-500/20",
            },
            {
              title: "সুপার ফাস্ট রেন্ডারিং",
              desc: "আমাদের আধুনিক ক্লাউড সার্ভারে ভিডিও তৈরি হবে চোখের পলকে।",
              icon: "⚡",
              color: "from-indigo-500/20",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="group p-12 rounded-[3.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-3xl hover:border-emerald-500/30 transition-all relative overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} to-transparent opacity-0 group-hover:opacity-100 transition-all`}
              />
              <div className="relative z-10">
                <div className="text-6xl mb-8">{feature.icon}</div>
                <h3 className="text-2xl font-black mb-4 text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed font-bold text-lg">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-16 text-center">
        <div className="text-slate-500 font-bold text-lg">
          © ২০২৬ রিমোভাইরাল ইনক.{" "}
          <span className="mx-3 text-emerald-500/30">•</span> মেইড উইথ লাভ ইন
          বাংলাদেশ
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
