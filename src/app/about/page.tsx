"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

/* ─────────────────────────────────────────────
   Story chapters — each has text + an image
───────────────────────────────────────────── */
const chapters = [
  {
    id: "beginnings",
    num: "01",
    label: "The Beginning",
    heading: "Athletic Roots,\nUnexpected Turns",
    image: "/images/media_1789842314508.png",
    imageAlt: "Evan early athletic days",
    imagePosition: "right",
    accent: "red",
    pullQuote:
      "I wasn't ever a particularly big guy, but I was always athletic.",
    paragraphs: [
      "I played soccer for eight years and skateboarded for another nine. I was always making the school teams, but academics were a different story.",
      "I struggled with school, and it wasn't until I was 33 that I discovered I had ADHD. Looking back, a lot of things finally started making sense.",
      "Skateboarding became something I gravitated toward because it was something nobody could tell me I couldn't do. It gave me an outlet, a challenge, and something I could constantly work to improve at.",
      "Eventually, around the age of 18, I reached a point where I realized I was pushing things pretty far — skating big stair sets, ledges, and obstacles where one bad fall could leave me with a broken leg. I finally decided it was time to hang it up.",
    ],
  },
  {
    id: "darkest",
    num: "02",
    label: "The Darkest Chapter",
    heading: "Loss, Pain &\nFinding a Way Out",
    image: "/images/media_1789842373916.png",
    imageAlt: "Evan going through tough times",
    imagePosition: "left",
    accent: "neutral",
    pullQuote:
      "I experienced the loss of my brother. I really wasn't doing well emotionally.",
    paragraphs: [
      "At that point in my life, I was going through quite a bit. I was partying a lot, I was in an unhealthy relationship — and then I experienced the loss of my brother.",
      "Eventually, I got out of that relationship, stepped away from the partying, and found myself in a place where I really wasn't doing well emotionally.",
      "Rather than allowing my circumstances to define me, I decided to put that energy somewhere productive. I started taking the gym seriously, and that's really where my entire journey began.",
      "The gym became my sanctuary. It was where I could clear my head, challenge myself, and feel good about what I was doing. After a workout, I always felt better — and that feeling kept me coming back.",
    ],
  },
  {
    id: "transformation",
    num: "03",
    label: "The Transformation",
    heading: "135 lbs to 200 lbs —\nEight Years of Work",
    image: "/images/media_1789842395998.png",
    imageAlt: "Evan's physical transformation",
    imagePosition: "right",
    accent: "red",
    pullQuote:
      "Eight years. 135 pounds to 200 pounds. That kind of transformation doesn't happen overnight.",
    paragraphs: [
      "I was spending around two hours a day in the gym, and over the course of eight years, I went from approximately 135 pounds at age 20 to 200 pounds.",
      "That kind of transformation doesn't happen overnight. It takes years of consistency, effort, and dedication.",
      "As I got closer to my 30s, I started looking at fitness differently. I had invested so much time into building my physique that I eventually wanted to see what I could accomplish on a competitive level.",
      "What started as a way to stay fit had gradually turned into something I never imagined I would pursue — bodybuilding competitions.",
    ],
  },
  {
    id: "today",
    num: "04",
    label: "Where I Stand Today",
    heading: "37 Years Old &\nStill Pushing Forward",
    image: "/images/media_side_pose.jpg",
    imageAlt: "Evan Austin today — strongest ever",
    imagePosition: "left",
    accent: "red",
    pullQuote:
      "Now, at 37, I'm probably the biggest and strongest I've ever been. The journey hasn't stopped.",
    paragraphs: [
      "Looking back, I realize the gym became much more than a place where I built my body. It gave me somewhere to direct my energy, something to work toward, and a sense of purpose during some of the most difficult periods of my life.",
      "Fitness isn't just about building muscle or changing the way you look. It's about what happens along the way — developing discipline, building confidence, learning consistency, and discovering what you're capable of.",
      "Sometimes you walk into the gym looking to change your body, and somewhere along the way, you end up changing your entire life.",
      "That's a big part of what I want to share with my clients. You bring the commitment. I'll provide the direction. Together, we'll put in the work and make the transformation happen.",
    ],
  },
];

/* ─────────────────────────────────────────────
   Philosophy pillars (shown after chapters)
───────────────────────────────────────────── */
const pillars = [
  {
    icon: "😴",
    title: "Rest & Recovery",
    body: "Sleep 6–8 hrs. Your body recovers while you sleep — cortisol, testosterone, fat loss all depend on it. Don't skip recovery.",
  },
  {
    icon: "💧",
    title: "Hydration",
    body: "Aim for a gallon of water a day as a baseline. Adjust for body size, activity, and sweat. Hydration drives performance.",
  },
  {
    icon: "🥩",
    title: "Keep Diet Simple",
    body: "I eat like a dog. Basic, consistent, no overthinking. Routine beats perfection. Just do it — every single day.",
  },
  {
    icon: "🔥",
    title: "Training Intensity",
    body: "High volume, controlled form, moderate-to-heavy weight. ~1 hour sessions. Feel the muscle working. No going through the motions.",
  },
];

/* ─────────────────────────────────────────────
   Accent helpers
───────────────────────────────────────────── */
const accentText: Record<string, string> = {
  red: "text-red-500",
  neutral: "text-neutral-400",
};
const accentBg: Record<string, string> = {
  red: "bg-red-500",
  neutral: "bg-neutral-500",
};
const accentBorder: Record<string, string> = {
  red: "border-red-500/40",
  neutral: "border-neutral-500/40",
};
const accentBgLight: Record<string, string> = {
  red: "bg-red-500/8",
  neutral: "bg-white/4",
};

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <main className="bg-[#050505] text-white min-h-screen overflow-x-hidden">

      {/* ══════════════ HERO ══════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-[80vh] flex flex-col items-center justify-end overflow-hidden pb-20 px-6"
      >
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(217,35,35,0.13),transparent)]" />

        {/* Hero image faded */}
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/hero2.png"
            alt="Evan Austin"
            fill
            className="object-cover object-top grayscale"
            priority
          />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-5xl w-full"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-[10px] uppercase tracking-[0.35em] text-red-500 mb-5"
          >
            Evan Austin · Personal Training
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-black uppercase tracking-tight leading-none mb-6"
          >
            The Story <br />
            <span className="text-red-500">Behind</span> The Work
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-neutral-400 text-lg md:text-xl max-w-xl leading-relaxed"
          >
            From skateparks to bodybuilding stages — the struggle, the loss, the discipline, and what it all means.
          </motion.p>

          {/* Chapter quick-links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {chapters.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="font-mono text-[10px] uppercase tracking-widest px-4 py-2 rounded-full border border-white/10 text-neutral-400 hover:border-red-500/50 hover:text-red-400 transition-colors"
              >
                {c.num} {c.label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-600">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-neutral-600 to-transparent"
          />
        </motion.div>
      </section>

      {/* ══════════════ CHAPTERS ══════════════ */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-0">
        {chapters.map((chapter, ci) => {
          const isRight = chapter.imagePosition === "right";
          return (
            <motion.section
              key={chapter.id}
              id={chapter.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative py-20 lg:py-28"
            >
              {/* Divider line */}
              {ci > 0 && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
              )}

              <div
                className={`flex flex-col ${
                  isRight ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-10 lg:gap-16 items-start`}
              >
                {/* ── TEXT SIDE ── */}
                <div className="flex-1 min-w-0">
                  {/* Chapter label */}
                  <motion.div
                    initial={{ opacity: 0, x: isRight ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 mb-6"
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.35em] ${accentText[chapter.accent]}`}
                    >
                      {chapter.num}
                    </span>
                    <div className={`h-px w-10 ${accentBg[chapter.accent]}`} />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                      {chapter.label}
                    </span>
                  </motion.div>

                  {/* Heading */}
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-tight mb-8"
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {chapter.heading}
                  </motion.h2>

                  {/* Pull quote */}
                  <motion.div
                    initial={{ opacity: 0, x: isRight ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className={`relative pl-5 border-l-2 ${accentBorder[chapter.accent]} ${accentBgLight[chapter.accent]} rounded-r-xl p-5 mb-7`}
                  >
                    <Quote
                      className={`w-4 h-4 mb-2 opacity-50 ${accentText[chapter.accent]}`}
                    />
                    <p
                      className={`text-base md:text-lg font-semibold leading-relaxed italic ${accentText[chapter.accent]}`}
                    >
                      "{chapter.pullQuote}"
                    </p>
                  </motion.div>

                  {/* Body paragraphs */}
                  <div className="space-y-4">
                    {chapter.paragraphs.map((para, pi) => (
                      <motion.p
                        key={pi}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: 0.2 + pi * 0.07 }}
                        className="text-neutral-300 leading-[1.9] text-base md:text-[16px]"
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>
                </div>

                {/* ── IMAGE SIDE ── */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.93, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="w-full lg:w-[42%] shrink-0"
                >
                  <div className="relative">
                    {/* Chapter number watermark */}
                    <span
                      className={`absolute -top-6 ${
                        isRight ? "-right-3" : "-left-3"
                      } font-black text-[7rem] leading-none select-none pointer-events-none z-0 opacity-[0.04]`}
                    >
                      {chapter.num}
                    </span>

                    {/* Image frame */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-black/70 group">
                      <div className="aspect-[3/4] relative">
                        <Image
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          fill
                          className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
                          sizes="(max-width: 768px) 100vw, 42vw"
                        />
                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                        {/* Caption bar */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mb-0.5">
                              {chapter.num}
                            </p>
                            <p className="font-bold text-xs uppercase tracking-wider text-white">
                              {chapter.label}
                            </p>
                          </div>
                          {chapter.accent === "red" && (
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Accent glow behind image */}
                    {chapter.accent === "red" && (
                      <div className="absolute -inset-4 bg-red-600/5 rounded-3xl blur-2xl -z-10" />
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* ══════════════ PHILOSOPHY PILLARS ══════════════ */}
      <section className="bg-[#0a0a0a] border-t border-white/5 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-red-500 mb-4">
              The Philosophy
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              How I Coach.<br />
              <span className="text-neutral-500">What I Live By.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-red-500/30 hover:bg-[#141414] transition-all group"
              >
                <span className="text-3xl mb-4 block">{pillar.icon}</span>
                <h3 className="font-bold uppercase tracking-widest text-xs text-white mb-3 group-hover:text-red-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CLOSING QUOTE ══════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="text-center"
          >
            <div className="text-5xl mb-6 opacity-30">"</div>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-white mb-6">
              Sometimes you walk into the gym looking to change your body,
              and somewhere along the way, you end up{" "}
              <span className="text-red-500">changing your entire life.</span>
            </p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              — Evan Austin
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-[#111] to-[#0c0c0c] border border-white/8 rounded-2xl p-10 md:p-16 overflow-hidden"
          >
            {/* BG accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-red-500 mb-3">
                  Ready to begin?
                </p>
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
                  You bring the commitment.<br />
                  <span className="text-red-500">I'll provide the direction.</span>
                </h3>
                <p className="text-neutral-400 mt-4 max-w-lg leading-relaxed">
                  No shortcuts. No overnight fixes. Real results earned through discipline, consistency, and hard work.
                </p>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-colors"
                  >
                    Book a Consultation <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
                <Link href="/services">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-colors w-full justify-center"
                  >
                    View Services
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="h-12" />
    </main>
  );
}
