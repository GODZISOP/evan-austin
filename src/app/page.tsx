"use client";

import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";


const ScrollRevealWord = ({ children, progress, range, colors = ["#525252", "#ffffff"], className }: { children: React.ReactNode, progress: any, range: [number, number], colors?: string[], className?: string }) => {
  const color = useTransform(progress, range, colors);
  return <motion.span style={{ color }} className={className}>{children}</motion.span>;
};

const JourneySection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeCard, setActiveCard] = useState(1); // 1 is the middle card initially

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const cardTransition = { duration: 1.0, ease: [0.22, 1, 0.36, 1] as const }; // faster transition for clicks

  const baseVariants = {
    left: { 
      x: isMobile ? "-30%" : "-110%", 
      y: isMobile ? "8%" : "8%", 
      rotateY: isMobile ? 175 : 165, 
      rotateZ: isMobile ? -8 : -6, 
      scale: 1,
      transition: cardTransition 
    },
    right: { 
      x: isMobile ? "30%" : "110%", 
      y: isMobile ? "12%" : "8%", 
      rotateY: isMobile ? 185 : 195, 
      rotateZ: isMobile ? 8 : 6, 
      scale: 1,
      transition: cardTransition 
    },
    middle: { 
      x: "0%", 
      y: isMobile ? "0%" : "-4%", 
      scale: isMobile ? 1 : 1.05, 
      rotateY: 180, 
      rotateZ: 0,
      transition: cardTransition 
    }
  };

  const getCardStyle = (index: number) => {
    let visibleVariant = baseVariants.right;
    let zIndex = 10;
    
    if (index === activeCard) {
      visibleVariant = baseVariants.middle;
      zIndex = 30;
    } else if (index === (activeCard + 1) % 3) {
      visibleVariant = baseVariants.right; // Next card
      zIndex = 20;
    } else {
      visibleVariant = baseVariants.left; // Prev card
      zIndex = 10;
    }
    
    return {
      variants: {
        hidden: { x: "0%", y: "0%", rotateY: 0, rotateZ: 0, scale: 1 },
        visible: visibleVariant
      },
      zIndex
    };
  };

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveCard((activeCard - 1 + 3) % 3);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveCard((activeCard + 1) % 3);
  };

  return (
    <section id="transformations" className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col items-center justify-center py-24 lg:py-32">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] lg:w-[1200px] h-[800px] lg:h-[1200px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] as const }}
        className="text-3xl md:text-5xl lg:text-7xl text-white font-serif tracking-tight mb-12 md:mb-16 z-10 px-4 text-center"
      >
        Where are you <span className="italic text-neutral-400 font-light">in</span> your fitness journey?
      </motion.h2>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.4 }}
        style={{ perspective: 1200 }} 
        className="relative w-[260px] md:w-[320px] lg:w-[360px] h-[360px] md:h-[440px] lg:h-[500px] z-10 flex items-center justify-center mt-4 md:mt-8"
      >
        
        {/* Left Card: BUILD YOUR FOUNDATION (Index 0) */}
        <motion.div 
          variants={getCardStyle(0).variants}
          onClick={(e) => activeCard === 0 ? handleNext(e) : setActiveCard(0)}
          style={{ transformStyle: "preserve-3d", zIndex: getCardStyle(0).zIndex }}
          className="absolute inset-0 origin-bottom cursor-pointer group"
        >
          {/* Front Face (Red Cover) */}
          <div className="absolute inset-0 bg-[#d92323] rounded-2xl shadow-[0_0_50px_rgba(217,35,35,0.4)] [backface-visibility:hidden]" />
          
          {/* Back Face (Gray Content) */}
          <div className="absolute inset-0 bg-[#e6e6e6] rounded-2xl p-8 lg:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
             <div className="mb-auto w-full flex justify-between items-start text-black relative z-10">
               <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>
               <div className="text-right">
                 <div className="text-2xl font-bold tracking-tight">$49</div>
                 <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold">/month</div>
               </div>
             </div>
             <div className="relative z-10">
               <h3 className="text-3xl lg:text-4xl font-bold text-black mb-4 leading-tight tracking-tight">BUILD YOUR<br/>FOUNDATION</h3>
               <p className="text-xs lg:text-sm text-black/60 font-medium leading-relaxed">New to training? Build the fundamentals, learn proper movement, develop confidence, and create habits that actually last.</p>
             </div>
          </div>
        </motion.div>

        {/* Right Card: BREAK YOUR PLATEAU (Index 2) */}
        <motion.div 
          variants={getCardStyle(2).variants}
          onClick={(e) => activeCard === 2 ? handleNext(e) : setActiveCard(2)}
          style={{ transformStyle: "preserve-3d", zIndex: getCardStyle(2).zIndex }}
          className="absolute inset-0 origin-bottom cursor-pointer group"
        >
          {/* Front Face (Red Cover) */}
          <div className="absolute inset-0 bg-[#d92323] rounded-2xl shadow-[0_0_50px_rgba(217,35,35,0.4)] [backface-visibility:hidden]" />
          
          {/* Back Face (Dark Content) */}
          <div className="absolute inset-0 bg-[#121212] rounded-2xl p-8 lg:p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/5 flex flex-col justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
             <div className="mb-auto w-full flex justify-between items-start text-white opacity-80 relative z-10">
               <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c0 4.97-4.03 9-9 9 4.97 0 9 4.03 9 9 0-4.97 4.03-9 9-9-4.97 0-9-4.03-9-9z"/></svg>
               <div className="text-right opacity-100">
                 <div className="text-2xl font-bold tracking-tight">$149</div>
                 <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold">/month</div>
               </div>
             </div>
             <div className="relative z-10">
               <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight tracking-tight">BREAK YOUR<br/>PLATEAU</h3>
               <p className="text-xs lg:text-sm text-white/50 font-medium leading-relaxed">Training hard but not seeing the progress you expect? We'll identify what's holding you back and build a strategy.</p>
             </div>
          </div>
        </motion.div>

        {/* Middle Card: PROGRESSIVE OVERLOAD (Index 1) */}
        <motion.div 
          variants={getCardStyle(1).variants}
          onClick={(e) => activeCard === 1 ? handleNext(e) : setActiveCard(1)}
          style={{ transformStyle: "preserve-3d", zIndex: getCardStyle(1).zIndex }}
          className="absolute inset-0 origin-bottom cursor-pointer group"
        >
          {/* Front Face (Red Cover) */}
          <div className="absolute inset-0 bg-[#d92323] rounded-2xl shadow-[0_30px_60px_rgba(217,35,35,0.4)] [backface-visibility:hidden]" />
          
          {/* Back Face (Red Content) */}
          <div className="absolute inset-0 bg-[#d92323] rounded-2xl p-8 lg:p-10 shadow-[0_30px_60px_rgba(217,35,35,0.4)] flex flex-col justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
             <div className="mb-auto w-full flex justify-between items-start text-white relative z-10">
               <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/></svg>
               <div className="text-right">
                 <div className="text-2xl font-bold tracking-tight">$99</div>
                 <div className="text-[10px] uppercase tracking-widest opacity-80 font-bold">/month</div>
               </div>
             </div>
             <div className="relative z-10">
               <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight tracking-tight">PROGRESSIVE<br/>OVERLOAD</h3>
               <p className="text-xs lg:text-sm text-white/90 font-medium leading-relaxed">Consistently pushing the boundaries of your performance. No shortcuts. No excuses. Just progress.</p>
             </div>
          </div>
        </motion.div>

        {/* Invisible Tap Zones for Mobile */}
        {isMobile && (
          <>
            <div 
              className="absolute top-0 bottom-0 left-[-40%] w-[50%] z-[100]" 
              onClick={handlePrev}
            />
            <div 
              className="absolute top-0 bottom-0 right-[-40%] w-[50%] z-[100]" 
              onClick={handleNext}
            />
          </>
        )}

      </motion.div>
    </section>
  );
};

const albums = [
  {
    id: "01",
    title: "COACH EVAN",
    count: "DEFIANTLY JACK3D",
    images: [
      "/images/evan-sauna-closeup.jpg",
      "/images/media_1789842373916.png"
    ]
  },
  {
    id: "02",
    title: "ASPIRE",
    count: "TO INSPIRE",
    images: [
      "/images/evan-physique-pose.jpg",
      "/images/evan-sauna-pose.jpg?v=2"
    ]
  },
  {
    id: "03",
    title: "SUPERHERO",
    count: "ADHD FOCUS",
    images: [
      "/images/media_1789842314508.png",
      "/images/evan-sauna-closeup.jpg"
    ]
  },
  {
    id: "04",
    title: "GO HARD",
    count: "OR GO HOME",
    images: [
      "/images/media_1789842373916.png",
      "/images/media_side_pose.jpg?v=5"
    ]
  },
  {
    id: "05",
    title: "OZARKS",
    count: "LIFESTYLE",
    images: [
      "/images/media_1789842333302.png?v=2",
      "/images/media_side_pose.jpg?v=5"
    ]
  }
];

const getImageObjectPosition = (src: string) => {
  if (src.includes("evan-sauna-pose")) return "50% 45%";
  if (src.includes("evan-sauna-closeup")) return "50% 35%";
  if (src.includes("evan-physique-pose")) return "50% 10%";
  return "50% 15%";
};

const GallerySection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // STRICTLY NO STICKY WRAPPER. NO EMPTY SPACE.
  // We map the animation exactly to the section entering the screen!
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"]
  });

  const [activeIndex, setActiveIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const activeAlbum = albums[activeIndex];
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % albums.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + albums.length) % albums.length);

  // HELLO Text fades out and slides up as section enters (0.1 to 0.4)
  const helloOpacity = useTransform(scrollYProgress, [0.1, 0.4], [1, 0]);
  const helloY = useTransform(scrollYProgress, [0.1, 0.4], ["0%", "-50%"]);

  // Bottom Text comes up from bottom tied perfectly to scroll (0.6 to 1.0)
  const bottomTextY = useTransform(scrollYProgress, [0.6, 1.0], ["100%", "0%"]);
  const bottomTextOpacity = useTransform(scrollYProgress, [0.6, 1.0], [0, 1]);

  // Gallery Controls fade in (0.8 to 1.0)
  const controlsOpacity = useTransform(scrollYProgress, [0.8, 1.0], [0, 1]);

  return (
    // Strictly h-screen. Absolutely no sticky wrapper, meaning ZERO empty space.
    <section id="gallery" ref={containerRef} className="relative w-full h-screen bg-[#050505] overflow-hidden flex flex-col justify-center">
        
        {/* Top Nav inside section */}
        <div className="absolute top-0 left-0 w-full p-8 hidden md:flex justify-between text-[10px] md:text-xs font-mono uppercase tracking-widest text-neutral-400 z-50">
          <div>EVAN AUSTIN</div>
          <div className="flex gap-8">
            <a href="https://instagram.com/defiantly_jack3d" target="_blank" rel="noreferrer" className="hover:text-white transition-colors hidden sm:block">INSTAGRAM</a>
            <a href="/#gallery" className="text-white hover:text-red-500 transition-colors">GALLERY</a>
            <Link href="/contact" className="hover:text-white transition-colors hidden sm:block">CONTACT</Link>
          </div>
        </div>

        {/* HELLO Text Overlay */}
        <motion.div 
           style={{ opacity: helloOpacity, y: helloY }}
           className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-40"
         >
            <h1 className="text-[50px] md:text-[120px] leading-[0.8] font-light text-white tracking-tighter text-center mix-blend-normal md:mix-blend-difference will-change-transform">
              HELLO, I'M<br/>
              <span className="italic font-serif">EVAN</span><br/>
              AUSTIN
            </h1>
        </motion.div>

        {/* MAIN GALLERY CONTAINER - always rendered, no DOM swapping! */}
        <div className="relative w-full h-[60vh] flex items-center justify-center px-8 md:px-16 z-30">
          <div className="w-full h-full flex items-center gap-4 overflow-x-auto snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {albums.map((album, idx) => {
              const isActive = idx === activeIndex;
              // Center is 1. If idx=0, diff=1. If idx=2, diff=-1.
              const diff = 1 - idx; 
              
              // Dynamic transforms for each card!
              // When scroll is 0.2 (stacked): x = diff * 120%, rotate = 0
              // When scroll is 0.6 (fanning): x = diff * 60%, rotate = diff * 8
              // When scroll is 1.0 (settled): x = 0%, rotate = 0
              const xTransform = useTransform(
                scrollYProgress, 
                [0.2, 0.6, 1.0], 
                [`${diff * (isMobile ? 70 : 120)}%`, `${diff * (isMobile ? 35 : 60)}%`, "0%"]
              );
              const rotateTransform = useTransform(
                scrollYProgress, 
                [0.2, 0.6, 1.0], 
                [0, diff * -8, 0] // Negative to make left card tilt left, right card tilt right
              );
              const zIndex = idx === 1 ? 10 : 0;

              return (
                <div
                  key={album.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex flex-col shrink-0 cursor-pointer snap-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'w-[260px] md:w-[540px] h-[90%] md:h-full' : 'w-[160px] md:w-[240px] h-[65%]'}`}
                  style={{ zIndex }}
                >
                  <motion.div 
                    style={{ x: xTransform, rotateZ: rotateTransform }}
                    className={`w-full flex-1 min-h-0 relative flex gap-3 will-change-transform ${isActive && !isMobile ? 'flex-row' : 'flex-col'}`}
                  >
                     {isActive ? (
                       isMobile ? (
                         <img
                           src={album.images[0]}
                           style={{ objectPosition: getImageObjectPosition(album.images[0]) }}
                           className="w-full h-full object-cover grayscale transition-all duration-700 rounded-sm shadow-2xl"
                         />
                       ) : (
                         <>
                           <img
                             src={album.images[0]}
                             style={{ objectPosition: getImageObjectPosition(album.images[0]) }}
                             className="flex-1 min-w-0 h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-sm shadow-2xl"
                           />
                           <img
                             src={album.images[1]}
                             style={{ objectPosition: getImageObjectPosition(album.images[1]) }}
                             className="flex-1 min-w-0 h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-sm shadow-2xl"
                           />
                         </>
                       )
                     ) : (
                       <img
                         src={album.images[0]}
                         style={{ objectPosition: getImageObjectPosition(album.images[0]) }}
                         className="w-full h-full object-cover grayscale opacity-50 hover:opacity-100 transition-all duration-700 rounded-sm shadow-xl"
                       />
                     )}
                  </motion.div>
                  
                  {/* Small text below card */}
                  <motion.div 
                    style={{ x: xTransform, opacity: controlsOpacity }}
                    className="mt-6 flex flex-col items-center"
                  >
                    <span className="text-[10px] tracking-[0.2em] text-white/80 uppercase">{album.title}</span>
                    <span className="text-[8px] tracking-widest text-white/40 mt-1">{album.count}</span>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Controls */}
        <motion.div style={{ opacity: controlsOpacity }} className="absolute inset-0 pointer-events-none z-[100]">
           <div className="absolute left-1/2 -translate-x-1/2 bottom-[120px] md:bottom-12 flex gap-4 z-20 pointer-events-auto">
             <button onClick={handlePrev} className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-colors">
               <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
             </button>
             <button onClick={handleNext} className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-colors">
               <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
             </button>
           </div>
        </motion.div>

        {/* Massive Bottom Typography linked perfectly to scroll! */}
        <motion.div style={{ y: bottomTextY, opacity: bottomTextOpacity }} className="absolute bottom-4 md:bottom-8 left-0 w-full px-4 md:px-12 flex justify-between items-baseline select-none pointer-events-none z-0 will-change-transform">
          <div className="text-[100px] md:text-[240px] leading-none font-light text-white tracking-tighter transition-all duration-500">
            {activeAlbum.id}
          </div>
          <div className="text-[40px] md:text-[140px] lg:text-[180px] leading-none font-light text-white tracking-tighter uppercase whitespace-nowrap transition-all duration-500">
            {activeAlbum.title}
          </div>
        </motion.div>

    </section>
  );
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation variants: smooth, ease-out, subtle upward/sideways drift (30px/20px), duration 0.7s
  const duration = 0.7;
  const ease = [0.21, 0.47, 0.32, 0.98] as const; // Smooth ease-out curve

  const driftFromLeft = {
    hidden: { opacity: 0, x: -30, y: 20 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration, ease } }
  };

  const driftFromRight = {
    hidden: { opacity: 0, x: 30, y: 20 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration, ease } }
  };

  const driftUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration, ease } }
  };

  const scaleUpFromBottom = {
    hidden: { opacity: 0, y: 100, scale: 0.6 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] as const } } // Slow, premium ease-out
  };

  const headingRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 85%", "center 35%"]
  });

  const headingText = "Welcome! I'm Evan Austin. Think of your body as a walking résumé — it represents the discipline, commitment, and hard work you've invested in yourself.";
  const headingWords = headingText.split(" ");

  return (
    <main className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-white font-sans overflow-x-hidden">
      
      {/* SECTION: Personal Palace */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black py-20 lg:py-0">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-black">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: 'url("/images/hero2.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'left top',
            }}
          />
        </div>

        {/* Content Container (Triggers all children when in view) */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          className="container mx-auto px-6 lg:px-16 relative z-20 flex flex-col lg:flex-row items-center justify-end h-full"
        >
          
          {/* Text (Right Side) */}
          <div className="max-w-xl w-full text-center lg:text-left lg:ml-auto mt-20 lg:mt-0 lg:mr-16">
            <motion.div 
              variants={driftFromRight} transition={{ delay: 0.1 }}
              className="inline-flex items-center px-1 py-1 pr-4 mb-8 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-xs font-semibold tracking-wider text-white shadow-xl"
            >
              <span className="text-white bg-red-600 px-3 py-1 rounded-full mr-3 uppercase text-[10px] tracking-widest font-bold">Evan</span> 
              COACH. ATHLETE. MENTOR.
            </motion.div>
            
            <motion.h2 
              variants={driftFromRight} transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-white text-glow"
            >
              BUILD THE BODY. <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">BUILD THE MIND.</span>
            </motion.h2>
            
            <motion.p 
              variants={driftFromRight} transition={{ delay: 0.3 }}
              className="text-base md:text-lg lg:text-xl text-white/75 max-w-md mx-auto lg:mx-0 font-light leading-relaxed mb-5"
            >
              My goal is to provide my clients with the knowledge, direction, and guidance needed to build not only a stronger, healthier body but also the mindset that comes with it.
            </motion.p>

            <motion.p
              variants={driftFromRight} transition={{ delay: 0.35 }}
              className="text-xs md:text-sm font-mono uppercase tracking-[0.2em] text-red-500 font-bold mb-12 lg:mb-0"
            >
              &ldquo;You can&apos;t fake results. You have to earn them.&rdquo;
            </motion.p>
          </div>

          {/* Left Floating Action Links */}
          <div className="flex flex-row lg:flex-col gap-4 lg:absolute lg:left-16 lg:top-1/2 lg:-translate-y-1/2 flex-wrap justify-center">
             <motion.div variants={driftFromLeft} transition={{ delay: 0.1 }}>
               <Link
                 href="/programs"
                 className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white text-black flex items-center justify-center font-bold shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 hover:bg-neutral-200 transition-all text-xs md:text-sm"
               >
                 Train
               </Link>
             </motion.div>
             <motion.div variants={driftFromLeft} transition={{ delay: 0.2 }}>
               <Link
                 href="/#about"
                 className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 flex items-center justify-center font-medium hover:bg-white/20 hover:border-red-500/40 transition-colors text-xs md:text-sm"
               >
                 About
               </Link>
             </motion.div>
             <motion.div variants={driftFromLeft} transition={{ delay: 0.3 }}>
               <Link
                 href="/contact"
                 className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 flex items-center justify-center font-medium hover:bg-white/20 hover:border-red-500/40 transition-colors text-xs md:text-sm"
               >
                 Apply
               </Link>
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: Studio Stats */}
      <section id="about" className="w-full bg-[#0a0a0a] py-24 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
            
            {/* Left Column */}
            <div className="w-full lg:w-1/4 flex flex-col gap-8 lg:gap-16">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.5 }} variants={driftUp}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 flex items-center gap-2"
              >
                <span className="text-red-600">[</span> ABOUT EVAN <span className="text-red-600">]</span>
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.5 }} variants={driftUp} transition={{ delay: 0.2 }}
                className="w-[200px] lg:w-full max-w-[280px] aspect-[4/5] relative rounded-lg overflow-hidden border border-white/5 opacity-80 hover:opacity-100 transition-opacity"
              >
                <div 
                  className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                  style={{
                    backgroundImage: 'url("/images/image%20copy.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center top',
                  }}
                />
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="w-full lg:w-3/4 flex flex-col">
              
              {/* Heading */}
              <h2 
                ref={headingRef}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-[3.1rem] font-bold leading-[1.15] tracking-tight mb-10 uppercase"
              >
                {headingWords.map((word, i) => {
                  const start = i / headingWords.length;
                  const end = start + (1 / headingWords.length);
                  return (
                    <span key={i}>
                      <ScrollRevealWord progress={scrollYProgress} range={[start, end]}>{word}</ScrollRevealWord>
                      {i < headingWords.length - 1 && " "}
                    </span>
                  );
                })}
              </h2>

              {/* Full About Us Narrative & Philosophy */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                variants={driftUp}
                className="mb-14 space-y-6 bg-[#101010] border border-white/10 rounded-2xl p-6 md:p-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-sm md:text-[15px] text-neutral-300 font-light leading-relaxed">
                  <div className="space-y-4">
                    <p>
                      <strong className="text-white font-semibold">Welcome! I&apos;m Evan Austin.</strong> My goal is to provide my clients with the knowledge, direction, and guidance needed to build not only a stronger, healthier body but also the mindset that comes with it.
                    </p>
                    <p>
                      When you step into the world of fitness, understand that you&apos;re building more than muscle. You&apos;re developing a <span className="text-white font-medium">mind-muscle connection, discipline, and a mindset</span> that will carry over into every aspect of your life. This isn&apos;t a temporary commitment or a quick fix. <span className="text-red-500 font-semibold">It&apos;s a lifestyle.</span>
                    </p>
                    <p>
                      There are no shortcuts to real results. Meaningful transformation comes from consistency, dedication, and hard work over time. The changes you&apos;re looking for don&apos;t happen overnight, but when you commit to the process, the results go far beyond what you see in the mirror.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <p>
                      When you respect yourself enough to show up, put in the work, and keep the promises you make to yourself, that confidence becomes visible. <span className="text-white font-medium">People notice the difference before you even say a word.</span>
                    </p>
                    <p>
                      Think of your body as a <span className="text-white font-semibold">walking résumé</span>. It represents the discipline, commitment, and hard work you&apos;ve invested in yourself. It&apos;s a reflection of what happens when you refuse to make excuses and choose to stay consistent.
                    </p>
                    <p>
                      My mission is to help you become a stronger version of yourself, both physically and mentally. I can&apos;t do the work for you, and I won&apos;t promise overnight results. What I can offer is the proper guidance, knowledge, accountability, and support to help you reach your goals and build a better future.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <p className="text-sm md:text-base text-white font-medium">
                    You bring the commitment. I&apos;ll provide the direction. Together, we&apos;ll put in the work and make the transformation happen.
                  </p>
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-red-600/15 border border-red-500/40 text-red-400 font-mono text-xs uppercase tracking-widest font-bold shrink-0">
                    Remember: You can&apos;t fake results. You have to earn them.
                  </span>
                </div>
              </motion.div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                
                {/* Card 1 */}
                <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} variants={scaleUpFromBottom} transition={{ delay: 0.2 }}
                  className="bg-[#121212] p-8 md:p-10 flex flex-col justify-between h-[320px] md:h-[400px] hover:bg-[#161616] transition-colors"
                >
                  <div>
                    <h3 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">100<span className="text-3xl text-neutral-500 ml-1">%</span></h3>
                    <p className="text-[9px] text-neutral-500 uppercase tracking-widest font-bold mt-4">Client Commitment</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest leading-[1.8] max-w-[150px] ml-auto">
                      My approach goes beyond simply counting reps and calories
                    </p>
                  </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} variants={scaleUpFromBottom} transition={{ delay: 0.3 }}
                  className="bg-[#121212] p-8 md:p-10 flex flex-col justify-between h-[320px] md:h-[400px] hover:bg-[#161616] transition-colors"
                >
                  <div>
                    <h3 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">24<span className="text-3xl text-neutral-500 ml-1">/7</span></h3>
                    <p className="text-[9px] text-neutral-500 uppercase tracking-widest font-bold mt-4">Support & Guidance</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest leading-[1.8] max-w-[150px] ml-auto">
                      Build the strength, discipline, confidence, and consistency
                    </p>
                  </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} variants={scaleUpFromBottom} transition={{ delay: 0.4 }}
                  className="bg-[#121212] p-8 md:p-10 flex flex-col justify-between h-[320px] md:h-[400px] hover:bg-[#161616] transition-colors relative overflow-hidden"
                >
                  <div className="flex justify-between items-start w-full">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-[10px] font-mono uppercase tracking-wider text-red-400 font-bold mb-4">
                        DIRECT 1-ON-1
                      </div>
                      <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-bold">Personalized For You</p>
                    </div>
                    
                    <div className="w-16 h-20 bg-red-600/80 blur-[2px] rounded-sm" />
                  </div>
                  <div className="text-left mt-auto">
                    <p className="text-[10px] text-white/80 font-bold uppercase tracking-widest leading-[1.8]">
                      <span className="text-red-500">100%</span> Custom<br/>
                      Built around your<br/>
                      goals and lifestyle
                    </p>
                  </div>
                </motion.div>

              </div>

              {/* ── View Full Story CTA ── */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.4 }}
                variants={driftUp}
                transition={{ delay: 0.5 }}
                className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5"
              >
                <Link href="/about">
                  <motion.button
                    whileHover={{ scale: 1.03, backgroundColor: "#b91c1c" }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="group relative inline-flex items-center gap-3 bg-red-600 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-xl overflow-hidden"
                  >
                    {/* animated shimmer */}
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
                      animate={{ translateX: ["−100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                    />
                    <span className="relative z-10">View Full Story</span>
                    <motion.svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16" height="16" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round"
                      className="relative z-10"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </motion.svg>
                  </motion.button>
                </Link>

                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="text-[11px] font-mono uppercase tracking-widest text-neutral-500"
                >
                  My story · Recovery · Diet · Training philosophy
                </motion.p>
              </motion.div>

            </div>
          </div>
          
          {/* Bottom Ethos Ticker */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.5 }} variants={driftUp} transition={{ delay: 0.5 }}
            className="w-full flex justify-between items-center mt-24 pt-10 border-t border-neutral-900/50 overflow-x-auto gap-8 pb-4"
          >
            {['YOUR BODY IS A WALKING RÉSUMÉ', 'YOU CAN\'T FAKE RESULTS — EARN THEM', 'MIND-MUSCLE CONNECTION', 'IT\'S A LIFESTYLE, NOT A QUICK FIX', 'YOU BRING THE COMMITMENT', 'I\'LL PROVIDE THE DIRECTION'].map((logo, i) => (
              <div key={i} className="flex items-center gap-2 text-neutral-400 font-bold uppercase tracking-[0.2em] text-[10px] whitespace-nowrap select-none">
                <div className="w-2 h-2 rounded-full bg-red-600" />
                {logo}
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* SECTION 3: Journey Fan-Out */}
      <JourneySection />


      {/* SECTION 5: Gallery */}
      <GallerySection />

      {/* SECTION 5B: FAQs */}
      <FaqSection />

      {/* SECTION 6: Contact */}
      <ContactSection />

    </main>
  );
}

const homeFaqs = [
  {
    id: "01",
    question: "Who is Coach Evan's 1-on-1 coaching built for?",
    answer: "My coaching is for anyone ready to drop the excuses and commit to real lifestyle change — whether you are a beginner building your foundation, an experienced lifter stuck at a plateau, or an athlete preparing to peak. You bring the commitment; I provide the direction, knowledge, and accountability."
  },
  {
    id: "02",
    question: "How quickly will I see physical results?",
    answer: "I won't promise overnight results or sell you a quick fix. Meaningful transformation comes from consistency, dedication, and hard work over time. When you show up daily and follow the protocol, you'll feel the shift in discipline, strength, and confidence within weeks — and the visual transformation follows naturally."
  },
  {
    id: "03",
    question: "How are the workout splits and training protocols delivered?",
    answer: "All training splits — including Leg Day, Arm Day, Push/Pull hypertrophy blocks, cardio protocols, and finishers — are accessible directly inside our interactive training platform with exact sets, rep targets, rest timers, and anatomical movement cues."
  },
  {
    id: "04",
    question: "What does 'mind-muscle connection' mean in your training philosophy?",
    answer: "You're building more than just muscle. Developing a true mind-muscle connection means training with deliberate control, proper biomechanics, and full mental focus on every rep rather than just moving weight from point A to point B."
  },
  {
    id: "05",
    question: "Do you provide nutrition guidance and form feedback?",
    answer: "Yes. Depending on your coaching tier, you receive macronutrient timing guidance tailored around your training window, weekly progress audits, and direct video form analysis where I break down your bar path, tempo, and positioning."
  },
  {
    id: "06",
    question: "Can I upgrade or switch my coaching tier as I progress?",
    answer: "Absolutely. All coaching plans are month-to-month with zero hidden contracts. As your foundation solidifies and your goals evolve toward progressive overload or elite 1-on-1 prep, we adjust your game plan accordingly."
  }
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="relative w-full bg-[#070707] text-white py-28 lg:py-36 border-t border-white/5 overflow-hidden">
      {/* Subtle Ambient Red Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-red-600/5 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">
          
          {/* Left Column: Editorial Header & Philosophy Callout */}
          <div className="lg:w-5/12 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 flex items-center gap-2 mb-6">
                <span className="text-red-600">[</span> FREQUENTLY ASKED QUESTIONS <span className="text-red-600">]</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] uppercase mb-6">
                STRAIGHT <span className="text-red-600">ANSWERS.</span><br />
                ZERO <span className="text-neutral-500">FLUFF.</span>
              </h2>

              <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed max-w-md mb-8">
                Everything you need to know before stepping into the work. No shortcuts, no gimmicks — just clear direction and real accountability.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-2xl bg-[#101010] border border-white/10">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold mb-2">
                THE WALKING RÉSUMÉ STANDARD
              </p>
              <p className="text-sm text-neutral-300 font-light leading-relaxed mb-6">
                &ldquo;When you respect yourself enough to show up, put in the work, and keep the promises you make to yourself, that confidence becomes visible. People notice the difference before you even say a word.&rdquo;
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest font-bold text-white hover:text-red-500 transition-colors"
              >
                <span>Still have a question? Ask Evan directly</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="lg:w-7/12 flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
            {homeFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.id} className="py-6 md:py-7">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 md:gap-6">
                      <span className={`text-xs font-mono font-bold tracking-widest transition-colors ${isOpen ? "text-red-500" : "text-neutral-500 group-hover:text-neutral-300"}`}>
                        {item.id}
                      </span>
                      <h3 className={`text-lg md:text-xl font-bold tracking-tight transition-colors ${isOpen ? "text-white" : "text-neutral-200 group-hover:text-white"}`}>
                        {item.question}
                      </h3>
                    </div>

                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 ${
                      isOpen
                        ? "bg-red-600 border-red-600 text-white rotate-45"
                        : "border-white/20 text-neutral-400 group-hover:border-white group-hover:text-white"
                    }`}>
                      <span className="text-lg leading-none font-light">+</span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pl-8 md:pl-11 pr-4 text-sm md:text-[15px] text-neutral-400 font-light leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "center 40%"]
  });

  const paragraphText = "You bring the commitment. I'll provide the direction. Together, we'll put in the work and make the transformation happen. Remember: You can't fake results. You have to earn them.";
  const paragraphWords = paragraphText.split(" ");

  const emailStr = "contact@evanaustin.com";
  const instaStr = "@defiantly_jack3d";

  const placeholderColor = useTransform(scrollYProgress, [0.2, 0.8], ["rgba(255,255,255,0.0)", "rgba(255,255,255,0.4)"]);
  const inputWidth = useTransform(scrollYProgress, [0.0, 0.8], ["0%", "100%"]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    goals: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const driftUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <section ref={containerRef} className="relative w-full bg-[#050505] text-white flex flex-col py-32 border-t border-white/5" id="contact">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-red-600/5 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Column: Heading & Info */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={staggerContainer}
          className="lg:w-1/2 flex flex-col justify-center"
        >
          <div className="mb-4 font-mono text-sm tracking-widest uppercase">
            <ScrollRevealWord progress={scrollYProgress} range={[0.0, 0.05]} colors={["#525252", "#ef4444"]}>Take</ScrollRevealWord>{" "}
            <ScrollRevealWord progress={scrollYProgress} range={[0.05, 0.1]} colors={["#525252", "#ef4444"]}>Action</ScrollRevealWord>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8">
            <ScrollRevealWord progress={scrollYProgress} range={[0.1, 0.2]}>START</ScrollRevealWord>{" "}
            <ScrollRevealWord progress={scrollYProgress} range={[0.2, 0.3]}>YOUR</ScrollRevealWord><br />
            <ScrollRevealWord progress={scrollYProgress} range={[0.3, 0.4]}>JOURNEY</ScrollRevealWord>
          </h1>
          
          <p className="text-lg md:text-xl font-light leading-relaxed max-w-md mb-12">
            {paragraphWords.map((word, i) => {
              const start = 0.4 + (i / paragraphWords.length) * 0.4;
              const end = 0.4 + ((i + 1) / paragraphWords.length) * 0.4;
              return (
                <span key={i}>
                  <ScrollRevealWord progress={scrollYProgress} range={[start, end]} colors={["#525252", "#a3a3a3"]}>
                    {word}
                  </ScrollRevealWord>
                  {i < paragraphWords.length - 1 && " "}
                </span>
              );
            })}
          </p>
          
          <motion.div variants={driftUp} className="flex flex-col gap-6">
            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Email</h4>
              <a href="mailto:contact@evanaustin.com" className="group text-xl transition-colors">
                {emailStr.split("").map((char, i) => (
                  <ScrollRevealWord key={i} progress={scrollYProgress} range={[0.8 + (i/emailStr.length)*0.1, 0.8 + ((i+1)/emailStr.length)*0.1]} className="group-hover:!text-red-500 transition-colors duration-300">
                    {char}
                  </ScrollRevealWord>
                ))}
              </a>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Instagram</h4>
              <a href="https://instagram.com/defiantly_jack3d" target="_blank" rel="noreferrer" className="group text-xl transition-colors">
                {instaStr.split("").map((char, i) => (
                  <ScrollRevealWord key={i} progress={scrollYProgress} range={[0.9 + (i/instaStr.length)*0.1, 0.9 + ((i+1)/instaStr.length)*0.1]} className="group-hover:!text-red-500 transition-colors duration-300">
                    {char}
                  </ScrollRevealWord>
                ))}
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={driftUp}
          className="lg:w-1/2 flex flex-col justify-center"
        >
          {isSubmitted ? (
            <div className="bg-[#121212] border border-white/10 p-12 rounded-2xl flex flex-col items-center justify-center text-center min-h-[400px]">
              <div className="w-16 h-16 bg-red-600/20 text-red-500 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Request Received</h3>
              <p className="text-white/60">I'll be in touch shortly to discuss your game plan.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-4">Full Name</label>
                  <motion.input 
                    type="text" 
                    id="name"
                    required
                    style={{ "--placeholder-color": placeholderColor, width: inputWidth } as any}
                    className="bg-[#121212] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-red-500 focus:bg-white/5 transition-all placeholder-[color:var(--placeholder-color)]"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-neutral-300 font-bold ml-4">Phone</label>
                  <motion.input 
                    type="tel" 
                    id="phone"
                    required
                    style={{ "--placeholder-color": placeholderColor, width: inputWidth } as any}
                    className="bg-[#121212] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-red-500 focus:bg-white/5 transition-all placeholder-[color:var(--placeholder-color)]"
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-neutral-300 font-bold ml-4">Email Address</label>
                <motion.input 
                  type="email" 
                  id="email"
                  required
                  style={{ "--placeholder-color": placeholderColor, width: inputWidth } as any}
                  className="bg-[#121212] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-red-500 focus:bg-white/5 transition-all placeholder-[color:var(--placeholder-color)]"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="goals" className="text-[10px] uppercase tracking-widest text-neutral-300 font-bold ml-4">Your Goals</label>
                <motion.textarea 
                  id="goals"
                  required
                  rows={4}
                  style={{ "--placeholder-color": placeholderColor, width: inputWidth } as any}
                  className="bg-[#121212] border border-white/10 rounded-3xl px-6 py-5 text-white focus:outline-none focus:border-red-500 focus:bg-white/5 transition-all resize-none placeholder-[color:var(--placeholder-color)]"
                  placeholder="Tell me about your current fitness level and what you want to achieve..."
                  value={formData.goals}
                  onChange={(e) => setFormData({...formData, goals: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="group w-full md:w-auto self-start mt-4 bg-red-600 hover:bg-red-500 disabled:bg-red-900 text-white rounded-full px-10 py-5 flex items-center justify-center gap-4 transition-all duration-300 font-bold tracking-widest text-xs uppercase"
              >
                {isSubmitting ? 'SENDING...' : 'APPLY FOR COACHING'}
                {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
};
