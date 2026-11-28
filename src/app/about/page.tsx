"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

const sections = [
  {
    id: "story",
    label: "My Story",
    heading: "How It All Started",
    color: "red",
    paragraphs: [
      "As far as my backstory goes, I got into fitness probably the same way a lot of people do. I wasn't ever a particularly big guy, but I was always athletic. I played soccer for eight years and skateboarded for another nine. I was always making the school teams, but academics were a different story.",
      "I struggled with school, and it wasn't until I was 33 that I discovered I had ADHD. Looking back, a lot of things finally started making sense.",
      "Skateboarding became something I gravitated toward because it was something nobody could tell me I couldn't do. It gave me an outlet, a challenge, and something I could constantly work to improve at.",
      "Eventually, around the age of 18, I reached a point where I realized I was pushing things pretty far. I was skating big stair sets, ledges, and obstacles where one bad fall could leave me with a broken leg. I finally decided it was time to hang it up.",
      "But knowing the kind of adrenaline junkie I am, I wasn't going to just stop being physically active. I needed something else to channel that energy into. Naturally, that led me to the gym.",
      "At that point in my life, I was going through quite a bit. I was partying a lot, I was in an unhealthy relationship, and then I experienced the loss of my brother. Eventually, I got out of that relationship, stepped away from the partying, and found myself in a place where I really wasn't doing well emotionally.",
      "Rather than allowing my circumstances to define me, I decided to put that energy somewhere productive. I started taking the gym seriously, and that's really where my entire journey began.",
      "The funny thing is, I never had any intention of becoming a bodybuilder. That was never even on my radar. If someone had told me at 17 years old that I would eventually become a bodybuilder, I probably would have laughed in their face and told them they were an idiot.",
      "But here we are.",
      "As the years went by, the gym became more than just a place to work out. It became my sanctuary. It was where I could clear my head, challenge myself, and feel good about what I was doing. I genuinely looked forward to it. After a workout, I always felt better, and that feeling kept me coming back.",
      "I was spending around two hours a day in the gym, and over the course of eight years, I went from approximately 135 pounds at age 20 to 200 pounds. That kind of transformation doesn't happen overnight. It takes years of consistency, effort, and dedication.",
      "As I got closer to my 30s, I started looking at fitness differently. I had invested so much time into building my physique that I eventually wanted to see what I could accomplish on a competitive level. That's when the idea of bodybuilding competitions started becoming a reality.",
      "What started as a way to stay fit had gradually turned into something I never imagined I would pursue.",
      "Now, at 37, I'm probably the biggest and strongest I've ever been, and I'm still pushing forward. The journey hasn't stopped, and I don't intend for it to anytime soon.",
      "Looking back, I realize the gym became much more than a place where I built my body. It gave me somewhere to direct my energy, something to work toward, and a sense of purpose during some of the most difficult periods of my life.",
      "And that's a big part of what I want to share with my clients. Fitness isn't just about building muscle or changing the way you look. It's about what happens along the way. It's about developing discipline, building confidence, learning consistency, and discovering what you're capable of when you commit yourself to something.",
      "Sometimes you walk into the gym looking to change your body, and somewhere along the way, you end up changing your entire life.",
    ],
  },
  {
    id: "recovery",
    label: "Recovery",
    heading: "Rest, Recovery & Stretching",
    color: "cyan",
    paragraphs: [
      "Let's talk about something that's just as important as training and nutrition: rest, recovery, and stretching.",
      "You have to get your rest in. There's no getting around it. Ideally, you want to be sleeping somewhere between 6–8 hours a night, if not more. Personally, I'd like to get more sleep myself, but I generally average around six hours.",
      "Here's what you need to understand: your body recovers while you sleep. Sleep plays a major role in muscle recovery, hormone regulation, energy levels, and overall performance. When you're consistently not getting enough sleep, your cortisol levels can increase, testosterone can be negatively affected, and your body may have a harder time recovering. Poor sleep can also make it more difficult to manage your weight, lose body fat, and maintain the physique you're working so hard to build.",
      "So don't overlook your sleep. You can train as hard as you want and eat as clean as you want, but if you're not allowing your body enough time to recover, you're holding yourself back.",
      "Hydration is another big one. You need to drink plenty of water throughout the day. As a general starting point, I recommend aiming for around a gallon a day, adjusting that amount based on your body size, activity level, sweat loss, and individual needs. Hydration plays an important role in muscle function, performance, and recovery.",
      "And finally, let's talk about stretching. Do not neglect your stretching. It's an important part of maintaining mobility, flexibility, and healthy movement. Your muscles need to be able to move through their ranges of motion properly. Incorporating regular stretching can help you maintain that mobility, improve how you move, and support your ability to train consistently.",
      "I also want you to understand that taking care of your body now can save you a lot of frustration later. You don't want to constantly push yourself in the gym while ignoring the maintenance your body needs.",
      "I speak from experience. I've injured myself more times than I can count, and I've had to learn a lot of these lessons the hard way. There are plenty of things I wish I had understood before getting hurt, but that's part of my journey. I've learned along the way, and I want to help you avoid making some of the same mistakes.",
      "Remember, building a great physique isn't just about how hard you train. It's about how well you take care of your body outside the gym, too. Train hard. Eat right. Recover properly. Take care of your body, and give it the time it needs to grow.",
    ],
  },
  {
    id: "diet",
    label: "Diet",
    heading: "The Diet: Keep It Simple",
    color: "amber",
    paragraphs: [
      "When it comes to nutrition, I believe in keeping things straightforward. We're going to follow a relatively simple diet plan that's consistent from day to day. Obviously, we'll make adjustments along the way depending on your goals. Whether you're looking to lose weight, gain weight, or build muscle, we'll adjust your food intake accordingly.",
      "At the end of the day, we're all here because we want to be in the best shape we possibly can. My philosophy is pretty simple: I eat like a dog. Seriously. I keep it basic, I eat what I need to eat, and I don't overthink it.",
      "Get used to having a routine. Don't overcomplicate nutrition, and don't spend so much time thinking about it that you lose sight of the bigger picture. You want results? Then put the plan into action.",
      "There's a reason Nike's famous slogan, \"Just Do It,\" has stuck around for so long. I used to not think much of it, but as I've gotten older, I've come to understand exactly what it means.",
      "When people ask me how I stay consistent or how I maintain my physique, nine times out of ten, my answer is simple: I just freaking do it.",
      "And that's the truth. There are plenty of days when I don't feel like doing everything required to maintain this lifestyle. There are days when I'd rather take the easy route. But that's where discipline comes in.",
      "The funny thing is, sometimes you don't want to do the things required to achieve your goals, but deep down, you absolutely do want the results. That's the difference between wanting something and being willing to work for it.",
    ],
  },
  {
    id: "training",
    label: "Training",
    heading: "Training Intensity & Execution",
    color: "red",
    paragraphs: [
      "When it comes to working out, the goal is to train with enough intensity, consistency, and discipline to give your body every opportunity to produce results. That's the philosophy behind how this training program is structured.",
      "You're going to be performing a relatively high volume of sets and reps, using moderate-to-heavy weight, with controlled form and execution. The goal is not to just go through the motions — it's to actually feel the muscles working and to push them hard enough to stimulate growth.",
      "Sessions are designed to run around one hour. That's enough time to get serious work done without burning yourself out or losing focus. Quality beats quantity every time.",
      "Every rep, every set, every session — it all adds up. The results you're after are built one workout at a time. Show up, put in the work, and trust the process.",
      "Think of your body as a walking résumé. It represents the discipline, commitment, and hard work you've invested in yourself. It's a reflection of what happens when you refuse to make excuses and choose to stay consistent.",
      "You can't fake results. You have to earn them.",
    ],
  },
];

const accentMap: Record<string, string> = {
  red: "text-red-500",
  cyan: "text-cyan-400",
  amber: "text-amber-400",
};

const borderMap: Record<string, string> = {
  red: "border-red-500/40",
  cyan: "border-cyan-400/40",
  amber: "border-amber-400/40",
};

const bgMap: Record<string, string> = {
  red: "bg-red-500/8",
  cyan: "bg-cyan-400/8",
  amber: "bg-amber-400/8",
};

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <main className="bg-[#050505] text-white min-h-screen">
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative min-h-[72vh] flex flex-col items-center justify-end overflow-hidden pb-20 px-6"
      >
        {/* bg gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(217,35,35,0.12),transparent)]" />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-4xl w-full text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-[10px] uppercase tracking-[0.35em] text-red-500 mb-6"
          >
            Evan Austin · Personal Training
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none mb-8"
          >
            The Story <br />
            <span className="text-red-500">Behind</span> The Work
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            From skateparks to bodybuilding stages — the philosophy, the discipline, and the mindset that built everything.
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-600">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-neutral-600 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── Sticky nav pills ── */}
      <div className="sticky top-20 z-50 flex justify-center py-3 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="pointer-events-auto flex gap-2 bg-black/70 backdrop-blur-md border border-white/8 rounded-full px-3 py-2"
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full transition-colors hover:bg-white/10 ${accentMap[s.color]}`}
            >
              {s.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* ── Sections ── */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-32">
        {sections.map((section, si) => (
          <motion.section
            key={section.id}
            id={section.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            {/* Section label + heading */}
            <div className="mb-10">
              <p className={`font-mono text-[10px] uppercase tracking-[0.35em] mb-3 ${accentMap[section.color]}`}>
                0{si + 1} — {section.label}
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-tight">
                {section.heading}
              </h2>
              <div className={`w-16 h-0.5 mt-4 ${section.color === "red" ? "bg-red-500" : section.color === "cyan" ? "bg-cyan-400" : "bg-amber-400"}`} />
            </div>

            {/* Pull quote — first paragraph styled */}
            <div className={`relative pl-6 border-l-2 ${borderMap[section.color]} ${bgMap[section.color]} rounded-r-xl p-6 mb-8`}>
              <Quote className={`w-5 h-5 mb-3 opacity-60 ${accentMap[section.color]}`} />
              <p className={`text-lg md:text-xl font-medium leading-relaxed ${accentMap[section.color]}`}>
                {section.paragraphs[0]}
              </p>
            </div>

            {/* Body paragraphs */}
            <div className="space-y-5">
              {section.paragraphs.slice(1).map((para, pi) => (
                <motion.p
                  key={pi}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: pi * 0.04 }}
                  className="text-neutral-300 leading-[1.9] text-base md:text-lg"
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </motion.section>
        ))}

        {/* ── CTA footer ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border border-white/10 rounded-2xl p-10 text-center bg-gradient-to-b from-white/3 to-transparent"
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-red-500 mb-4">Ready to begin?</p>
          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
            You bring the commitment.<br />
            <span className="text-red-500">I'll provide the direction.</span>
          </h3>
          <p className="text-neutral-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Together we'll put in the work and make the transformation happen. No shortcuts. No overnight fixes. Just real results earned through discipline.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-colors"
          >
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom spacing */}
      <div className="h-24" />
    </main>
  );
}
