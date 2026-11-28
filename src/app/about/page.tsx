"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

/* ─── 4-column breakdown data (Evan's real details) ─── */
const breakdown = [
  {
    pct: "17+",
    unit: "YRS",
    label: "Training Experience",
    bullets: [
      "Started at age 20, now 37",
      "135 lbs → 200 lbs transformation",
      "Competitive bodybuilder",
      "Gym is his daily sanctuary",
    ],
  },
  {
    pct: "1-ON-1",
    unit: "",
    label: "Personal Coaching",
    bullets: [
      "Direct access to Evan 24/7",
      "Custom program for your goals",
      "Weight loss, muscle gain, bulk",
      "Accountability every step",
    ],
  },
  {
    pct: "100%",
    unit: "",
    label: "Client Commitment",
    bullets: [
      "No shortcuts, no quick fixes",
      "Mindset + physique coaching",
      "Real results through discipline",
      "Mind-muscle connection focus",
    ],
  },
  {
    pct: "3-IN-1",
    unit: "",
    label: "Full Lifestyle System",
    bullets: [
      "Training intensity & execution",
      "Simple consistent nutrition",
      "Rest, recovery & stretching",
      "Walking résumé philosophy",
    ],
  },
];

/* ─── Story chapters ─── */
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
    pullQuote: "I wasn't ever a particularly big guy, but I was always athletic.",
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
    pullQuote: "I experienced the loss of my brother. I really wasn't doing well emotionally.",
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
    pullQuote: "Eight years. 135 pounds to 200 pounds. That kind of transformation doesn't happen overnight.",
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
    pullQuote: "Now, at 37, I'm probably the biggest and strongest I've ever been. The journey hasn't stopped.",
    paragraphs: [
      "Looking back, I realize the gym became much more than a place where I built my body. It gave me somewhere to direct my energy, something to work toward, and a sense of purpose during some of the most difficult periods of my life.",
      "Fitness isn't just about building muscle or changing the way you look. It's about what happens along the way — developing discipline, building confidence, learning consistency, and discovering what you're capable of.",
      "Sometimes you walk into the gym looking to change your body, and somewhere along the way, you end up changing your entire life.",
      "That's a big part of what I want to share with my clients. You bring the commitment. I'll provide the direction. Together, we'll put in the work and make the transformation happen.",
    ],
  },
];

const accentText: Record<string, string> = { red: "text-red-500", neutral: "text-neutral-400" };
const accentBg: Record<string, string> = { red: "bg-red-500", neutral: "bg-neutral-500" };
const accentBorder: Record<string, string> = { red: "border-red-500/40", neutral: "border-neutral-500/40" };
const accentBgLight: Record<string, string> = { red: "bg-red-500/8", neutral: "bg-white/4" };

/* ─── Crosshair corner accent ─── */
function CornerAccent({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const cls = {
    tl: "top-0 left-0",
    tr: "top-0 right-0",
    bl: "bottom-0 left-0",
    br: "bottom-0 right-0",
  }[pos];
  return (
    <span className={`absolute ${cls} w-3 h-3 pointer-events-none`}>
      <span className="absolute top-1/2 left-0 w-full h-px bg-white/30 -translate-y-1/2" />
      <span className="absolute left-1/2 top-0 h-full w-px bg-white/30 -translate-x-1/2" />
    </span>
  );
}

/* ═══════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════ */
export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <main className="bg-[#050505] text-white min-h-screen overflow-x-hidden">

      {/* ══════════════════════════════════════
          EDITORIAL HERO — balanced, animated, centered layout
      ══════════════════════════════════════ */}
      {/* ══════════════════════════════════════
          EDITORIAL HERO — Fully Responsive (Mobile, Tablet, Desktop)
      ══════════════════════════════════════ */}
      <section ref={heroRef} className="relative w-full min-h-[100dvh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#c41e1e]">

        {/* ── Background Editorial Depth & Lighting ── */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d92323] via-[#b81818] to-[#8a0f0f]" />
        
        {/* Subtle radial spotlight on Evan */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 md:-translate-x-1/4 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-red-400/20 rounded-full blur-[90px] md:blur-[120px] pointer-events-none" />

        {/* Giant Watermark Typography across center (responsive clamp font size) */}
        <div className="absolute top-[28%] md:top-[32%] left-0 right-0 overflow-hidden pointer-events-none select-none z-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 0.12, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="font-black text-[15vw] md:text-[12vw] tracking-tighter uppercase whitespace-nowrap text-white leading-none pl-4 md:pl-6"
          >
            WALKING RÉSUMÉ
          </motion.div>
        </div>

        {/* Noise grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none z-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
        />

        {/* ── Top Header Bar & Branding ── */}
        <div className="relative z-30 px-5 sm:px-8 md:px-12 lg:px-16 pt-20 sm:pt-24 md:pt-28 flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6">
          
          {/* Main Title Block */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 border border-white/20 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-white/95 mb-3 sm:mb-4 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              ELITE FITNESS & MINDSET PHILOSOPHY
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]"
            >
              OUR CORE
              <br />
              <span className="text-white drop-shadow-md">PHILOSOPHY</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-white/85 max-w-md font-normal leading-relaxed"
            >
              17+ years of relentless consistency. You bring the commitment, I&apos;ll provide the direction.
            </motion.p>
          </div>

          {/* Top-Right Badge Stack */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex items-center gap-2.5 sm:gap-3 bg-black/35 backdrop-blur-md border border-white/15 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-lg shrink-0 self-start md:self-auto"
          >
            <div className="flex -space-x-2">
              {[
                "/images/media_1789842314508.png",
                "/images/media_1789842357428.png",
                "/images/media_1789842333302.png",
              ].map((src, i) => (
                <div
                  key={i}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white/60 overflow-hidden relative shadow-sm"
                >
                  <Image src={src} alt="Evan" fill className="object-cover grayscale hover:grayscale-0 transition-all" sizes="32px" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[11px] sm:text-xs uppercase tracking-wider text-white">Evan Austin</span>
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-white/70">Certified Coach</span>
            </div>
          </motion.div>
        </div>

        {/* ── Centered Evan Cutout Portrait (Responsive Sizing & Floating Motion) ── */}
        <div className="relative z-20 flex-1 flex items-end justify-center pointer-events-none select-none min-h-[280px] sm:min-h-[360px] md:min-h-[440px] lg:min-h-[500px] my-2 sm:my-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            style={{ y: imgY }}
            className="relative w-[85vw] sm:w-[65vw] md:w-[48vw] lg:w-[38vw] max-w-[520px] aspect-[3/4] -mb-2 sm:-mb-4 lg:-mb-6"
          >
            {/* Subtle energetic aura behind cutout */}
            <div className="absolute inset-x-8 top-12 bottom-0 bg-black/40 rounded-full blur-2xl -z-10" />

            {/* Floating animation wrapper */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full"
            >
              <Image
                src="/images/evan-cutout.png"
                alt="Evan Austin"
                fill
                className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                priority
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 38vw"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ── 4-Column Breakdown Row (2-col on mobile, 4-col on desktop) ── */}
        <div className="relative z-30 px-4 sm:px-8 md:px-12 lg:px-16 pb-6 sm:pb-8 md:pb-12 pt-1 sm:pt-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4"
          >
            {breakdown.map((col, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, backgroundColor: "rgba(0, 0, 0, 0.6)" }}
                transition={{ duration: 0.2 }}
                className="relative bg-black/45 backdrop-blur-md border border-white/15 hover:border-white/30 rounded-xl p-3.5 sm:p-4 md:p-6 flex flex-col justify-between transition-colors shadow-xl shadow-black/30"
              >
                <div>
                  <h3 className="font-bold text-xs sm:text-sm md:text-base uppercase tracking-wider text-white mb-2 sm:mb-3">
                    {col.label}
                  </h3>
                  <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-5">
                    {col.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-white/85 leading-tight sm:leading-relaxed font-light">
                        <span className="text-red-400 mt-0.5 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metric box with corner crosshairs */}
                <div className="relative inline-flex items-baseline gap-1 border border-white/25 rounded-lg px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/10 backdrop-blur-sm self-start">
                  <CornerAccent pos="tl" />
                  <CornerAccent pos="tr" />
                  <CornerAccent pos="bl" />
                  <CornerAccent pos="br" />
                  <span className="font-black text-lg sm:text-2xl md:text-3xl text-white leading-none">
                    {col.pct}
                  </span>
                  {col.unit && (
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/70">
                      {col.unit}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STORY CHAPTERS — image + text editorial
      ══════════════════════════════════════ */}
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
              {ci > 0 && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
              )}

              <div className={`flex flex-col ${isRight ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-16 items-start`}>

                {/* TEXT */}
                <div className="flex-1 min-w-0">
                  <motion.div
                    initial={{ opacity: 0, x: isRight ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 mb-6"
                  >
                    <span className={`font-mono text-[10px] uppercase tracking-[0.35em] ${accentText[chapter.accent]}`}>{chapter.num}</span>
                    <div className={`h-px w-10 ${accentBg[chapter.accent]}`} />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{chapter.label}</span>
                  </motion.div>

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

                  <motion.div
                    initial={{ opacity: 0, x: isRight ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className={`relative pl-5 border-l-2 ${accentBorder[chapter.accent]} ${accentBgLight[chapter.accent]} rounded-r-xl p-5 mb-7`}
                  >
                    <Quote className={`w-4 h-4 mb-2 opacity-50 ${accentText[chapter.accent]}`} />
                    <p className={`text-base md:text-lg font-semibold leading-relaxed italic ${accentText[chapter.accent]}`}>
                      &ldquo;{chapter.pullQuote}&rdquo;
                    </p>
                  </motion.div>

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

                {/* IMAGE */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.93, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="w-full lg:w-[42%] shrink-0"
                >
                  <div className="relative">
                    <span className={`absolute -top-6 ${isRight ? "-right-3" : "-left-3"} font-black text-[7rem] leading-none select-none pointer-events-none z-0 opacity-[0.04]`}>
                      {chapter.num}
                    </span>
                    <div className="relative rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-black/70 group">
                      <div className="aspect-[3/4] relative">
                        <Image
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          fill
                          className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
                          sizes="(max-width: 768px) 100vw, 42vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mb-0.5">{chapter.num}</p>
                            <p className="font-bold text-xs uppercase tracking-wider text-white">{chapter.label}</p>
                          </div>
                          {chapter.accent === "red" && (
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          )}
                        </div>
                      </div>
                    </div>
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

      {/* ══════════════════════════════════════
          PHILOSOPHY PILLARS
      ══════════════════════════════════════ */}
      <section className="bg-[#0a0a0a] border-t border-white/5 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-14">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-red-500 mb-4">The Philosophy</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              How I Coach.<br /><span className="text-neutral-500">What I Live By.</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "😴", title: "Rest & Recovery", body: "Sleep 6–8 hrs. Your body recovers while you sleep — cortisol, testosterone, fat loss all depend on it. Don't skip recovery." },
              { icon: "💧", title: "Hydration", body: "Aim for a gallon of water a day as a baseline. Adjust for body size, activity, and sweat. Hydration drives performance." },
              { icon: "🥩", title: "Keep Diet Simple", body: "I eat like a dog. Basic, consistent, no overthinking. Routine beats perfection. Just do it — every single day." },
              { icon: "🔥", title: "Training Intensity", body: "High volume, controlled form, moderate-to-heavy weight. ~1 hour sessions. Feel the muscle working. No going through the motions." },
            ].map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-red-500/30 hover:bg-[#141414] transition-all group">
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h3 className="font-bold uppercase tracking-widest text-xs text-white mb-3 group-hover:text-red-400 transition-colors">{p.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CLOSING QUOTE
      ══════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <div className="text-5xl mb-6 opacity-30">&ldquo;</div>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-white mb-6">
              Sometimes you walk into the gym looking to change your body, and somewhere along the way, you end up{" "}
              <span className="text-red-500">changing your entire life.</span>
            </p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">— Evan Austin</p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA
      ══════════════════════════════════════ */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-[#111] to-[#0c0c0c] border border-white/8 rounded-2xl p-10 md:p-16 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-red-500 mb-3">Ready to begin?</p>
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
                  You bring the commitment.<br /><span className="text-red-500">I&apos;ll provide the direction.</span>
                </h3>
                <p className="text-neutral-400 mt-4 max-w-lg leading-relaxed">
                  No shortcuts. No overnight fixes. Real results earned through discipline, consistency, and hard work.
                </p>
              </div>
              <div className="flex flex-col gap-3 shrink-0">
                <Link href="/contact">
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-colors">
                    Book a Consultation <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
                <Link href="/services">
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-colors w-full justify-center">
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
