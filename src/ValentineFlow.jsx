import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const EnvelopeStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    .clip-path-flap { clip-path: polygon(0 0, 100% 0, 50% 100%); }
    .clip-path-pocket { clip-path: polygon(0 38%, 50% 0, 100% 38%, 100% 100%, 0 100%); }
  `}} />
);

export default function ValentineFlow() {
  const [step, setStep] = useState("ask");
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [timeTogether, setTimeTogether] = useState({ y: 1, m: 5, w: 4, d: 7, s: 0 });
  const [isExiting, setIsExiting] = useState(false); // New state for fade out

  const [reasonIndex, setReasonIndex] = useState(0);
  const reasons = [
    { t: "Your beautiful soul...", img: "/1.jpg" },
    { t: "Your contagious laugh...", img: "/2.jpg" },
    { t: "My favorite person...", img: "/3.jpg" },
    { t: "The way you look at me...", img: "/4.jpg" },
    { t: "Every second with you...", img: "/5.jpg" },
    { t: "My forever and always...", img: "/6.jpg" }
  ];

  const letter =
    "To my [Siaa,babyy,labblabb],\n\n" +
    "They say home is a place, but for me, it’s a person—it’s you. " +
    "In a world that never stops moving, you are my favorite kind of quiet.\n\n" +
    "I love the way on how we laugh without minding the people around us, " +
    "and how you make even the simplest days feel like a celebration. " +
    "You aren't just my partner; you're my anchor and my greatest adventure.\n\n" +
    "Thank you for choosing me every single day. My heart is yours, forever.\n" +
    "Happy Valentine’s Day, my babyyyyy! 🌹";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeTogether(prev => ({ ...prev, s: prev.s + 1 }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isEnvelopeOpen) {
      let i = 0;
      const t = setInterval(() => {
        setTyped(letter.slice(0, i));
        i++;
        if (i > letter.length) clearInterval(t);
      }, 40);
      return () => clearInterval(t);
    }
  }, [isEnvelopeOpen, letter]);

  const handleYesClick = () => {
    confetti({ 
      particleCount: 150, 
      spread: 70, 
      origin: { y: 0.6 }, 
      colors: ["#be123c", "#fda4af", "#ffffff"] 
    });
    setStep("bouquet");
  };

  // UPDATED: Smooth Restart Logic
  const handleClose = () => {
    setIsExiting(true); // Start fade out
    setTimeout(() => {
      setStep("ask");
      setIsEnvelopeOpen(false);
      setTyped("");
      setReasonIndex(0);
      setIsExiting(false); // End fade out
    }, 800); 
  };

  const variants = {
    initial: { opacity: 0, x: 20, scale: 0.95 },
    animate: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.4, ease: "easeIn" } }
  };

  return (
    <motion.div 
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.8 }}
      className="relative h-screen w-full overflow-hidden bg-[#0f0506] font-sans text-white touch-none"
    >
      <EnvelopeStyles />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/40 via-black to-black" />

      {/* BACKGROUND DECORATIONS */}
      {step === "letter" && isEnvelopeOpen && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }}
              animate={{ y: "-10vh", opacity: [0, 1, 0] }}
              transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, delay: i * 0.5 }}
              className="absolute text-2xl"
            >
              {i % 2 === 0 ? "🌸" : "❤️"}
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === "ask" && (
          <motion.div 
            key="ask" 
            variants={variants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            className="relative z-10 flex h-screen flex-col items-center justify-center text-center px-4"
          >
            <div className="space-y-2 mb-12">
              <h1 className="text-4xl md:text-6xl font-extralight tracking-tight leading-none">
                Will you be my <br/>
                <span className="text-rose-600 font-black italic drop-shadow-[0_0_15px_rgba(225,29,72,0.4)]">
                  Valentine?
                </span>
              </h1>
            </div>

            <div className="flex flex-col items-center gap-6">
              <button 
                onClick={handleYesClick} 
                className="group relative w-72 overflow-hidden py-5 bg-rose-600 rounded-full text-xl font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(225,29,72,0.3)]"
              >
                <span className="relative z-10">Yes, I'd love to! 💞</span>
                <motion.div 
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </button>

              <motion.button 
                animate={{ x: noPos.x, y: noPos.y }} 
                onMouseEnter={() => setNoPos({ x: Math.random() * 200 - 100, y: Math.random() * 100 - 50 })}
                className="px-6 py-2 text-zinc-500 text-[10px] tracking-[0.3em] uppercase border border-zinc-500/20 rounded-full transition-all hover:bg-white/5"
              >
                I'll think about it 😅
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === "bouquet" && (
          <motion.div key="bouquet" variants={variants} initial="initial" animate="animate" exit="exit" className="relative z-10 flex flex-col items-center justify-center h-screen px-6 text-center">
            <h2 className="text-xl italic mb-6">A bouquet for you... 💐</h2>
            <div className="w-64 p-1 bg-gradient-to-tr from-rose-400 to-white rounded-2xl shadow-2xl">
              <img src="/flow.png" className="w-full rounded-xl" alt="bouquet" />
            </div>
            <button onClick={() => setStep("syncing")} className="mt-10 px-8 py-4 bg-rose-600 rounded-full font-bold uppercase text-xs tracking-widest active:scale-95 transition-all">Next Surprise →</button>
          </motion.div>
        )}

        {step === "syncing" && (
          <motion.div key="sync" variants={variants} initial="initial" animate="animate" exit="exit" className="relative z-10 flex flex-col items-center justify-center h-screen">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} className="text-9xl mb-8">❤️</motion.div>
            <p className="text-rose-200 tracking-widest uppercase text-xs animate-pulse">Syncing heartbeats...</p>
            <motion.div initial={{ width: 0 }} animate={{ width: "200px" }} transition={{ duration: 2.5 }} onAnimationComplete={() => setStep("reasons")} className="h-1 bg-rose-600 mt-4 shadow-[0_0_10px_#e11d48]" />
          </motion.div>
        )}

        {step === "reasons" && (
          <motion.div key="reasons" variants={variants} initial="initial" animate="animate" exit="exit" className="relative z-10 flex flex-col items-center justify-center h-screen px-6">
            <AnimatePresence mode="wait">
              <motion.div 
                key={reasonIndex}
                initial={{ rotate: -5, scale: 0.8, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ x: 100, opacity: 0, rotate: 10, transition: { duration: 0.3 } }}
                className="bg-white p-3 pb-10 shadow-2xl w-64 border-b-[15px] border-white"
              >
                <img src={reasons[reasonIndex].img} className="w-full h-64 object-cover rounded-sm" alt="memory" />
                <p className="text-black font-serif italic mt-4 text-center text-sm">{reasons[reasonIndex].t}</p>
                <div className="mt-2 text-[10px] text-zinc-400 text-center font-sans tracking-widest">{reasonIndex + 1} / 6</div>
              </motion.div>
            </AnimatePresence>
            <button 
              onClick={() => reasonIndex < reasons.length - 1 ? setReasonIndex(r => r + 1) : setStep("letter")}
              className="mt-10 px-6 py-2 bg-white/10 rounded-full text-xs tracking-widest uppercase border border-white/20 active:scale-95 transition-all"
            >
              {reasonIndex < reasons.length - 1 ? "Keep Going →" : "Read My Letter ✨"}
            </button>
          </motion.div>
        )}

        {step === "letter" && (
          <motion.div key="letter" variants={variants} initial="initial" animate="animate" exit="exit" className="relative z-50 flex h-screen w-full flex-col items-center justify-center p-4">
            <div className="flex flex-col items-center w-full max-w-md h-[600px] relative">
              <div className="flex gap-2 mb-8 w-full z-[70] relative">
                {[{l: 'Y', v: timeTogether.y}, {l: 'M', v: timeTogether.m}, {l: 'W', v: timeTogether.w}, {l: 'D', v: timeTogether.d}].map((item, i) => (
                  <div key={i} className="bg-black/80 backdrop-blur-md p-2 rounded-xl border border-rose-500/30 flex-1 text-center shadow-2xl">
                    <div className="text-lg font-bold text-rose-500">{item.v}</div>
                    <div className="text-[7px] uppercase text-zinc-500 font-bold">{item.l}</div>
                  </div>
                ))}
              </div>

              <div className="relative w-full h-full flex flex-col items-center justify-center mb-12">
                <AnimatePresence>
                  {isEnvelopeOpen && (
                    <motion.div 
                      key="paper"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 40, damping: 15 }}
                      className="w-[92%] bg-[#fdfaf3] p-6 rounded-sm shadow-2xl border border-black/5 overflow-y-auto max-h-[450px]"
                      style={{ backgroundImage: 'repeating-linear-gradient(#fdfaf3 0px, #fdfaf3 24px, #e5e5e5 25px)' }}
                    >
                      <div className="text-rose-900/10 text-5xl absolute top-2 right-4 italic font-serif select-none">S</div>
                      <p className="text-zinc-800 font-serif italic text-sm leading-[24px] pt-1 whitespace-pre-line">
                        {typed}
                        <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-1 h-4 bg-rose-500 ml-1" />
                      </p>
                      {typed.length >= letter.length && (
                        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setStep("final")} className="mt-6 w-full py-3 bg-zinc-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-xl">Claim Your Prize</motion.button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {!isEnvelopeOpen && (
                    <motion.div 
                      key="envelope-base"
                      exit={{ y: 200, opacity: 0, transition: { duration: 0.5 } }}
                      onClick={() => setIsEnvelopeOpen(true)}
                      className="relative z-20 w-full h-44 bg-[#5c0e15] rounded-b-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] cursor-pointer hover:scale-105 transition-transform"
                    >
                      <motion.div 
                        animate={{ rotateX: 0, zIndex: 25 }} 
                        className="absolute top-0 w-full h-full origin-top"
                      >
                        <div className="w-full h-full bg-[#7a161e] clip-path-flap shadow-md flex items-center justify-center">
                            <div className="text-white/30 text-[10px] tracking-widest font-bold uppercase animate-pulse">Touch to Open</div>
                        </div>
                      </motion.div>

                      <div className="absolute inset-0 z-20 bg-[#6b1119] clip-path-pocket flex items-center justify-center">
                        <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center border-2 border-white/10 shadow-lg">
                          <span className="text-xl">❤️</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}

        {step === "final" && (
          <motion.div 
            key="final" 
            initial={{ scale: 0.5, opacity: 0, rotateY: -30 }} 
            animate={{ scale: 1, opacity: 1, rotateY: 0 }} 
            transition={{ type: "spring", damping: 12, stiffness: 100 }}
            className="z-10 flex h-screen flex-col items-center justify-center p-6 w-full text-center"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="group relative w-full max-w-[320px] mb-12"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 to-yellow-200 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              
              <div className="relative w-full bg-gradient-to-br from-yellow-100 via-yellow-500 to-yellow-700 p-[2px] rounded-[2.5rem] shadow-[0_20px_50px_rgba(234,179,8,0.3)]">
                <div className="bg-zinc-950 rounded-[2.4rem] p-8 overflow-hidden relative">
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear", repeatDelay: 1 }}
                    className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                  />

                  <div className="relative z-10">
                    <h4 className="text-yellow-500 tracking-[0.3em] font-black text-[9px] mb-2 uppercase opacity-80">Premium Valentine Access</h4>
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent mb-6" />
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-yellow-400 to-yellow-700 mb-2 italic uppercase tracking-tighter">
                      Golden Ticket
                    </h2>
                    <p className="text-[10px] text-yellow-500/60 font-medium mb-8 tracking-widest uppercase">Admit One: My Favorite Person</p>

                    <div className="space-y-4 text-left text-[12px] text-zinc-300 mb-10 px-4 py-4 border-y border-yellow-500/10 bg-yellow-500/[0.02] rounded-2xl">
                      <div className="flex items-center gap-3">
                        <span className="text-yellow-500 text-lg">✨</span>
                        <p className="font-medium tracking-wide">Exclusive Dinner Date</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-yellow-500 text-lg">♾️</span>
                        <p className="font-medium tracking-wide">Unlimited Hugs & Kisses</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-yellow-500 text-lg">⏳</span>
                        <p className="font-medium tracking-wide italic">Valid for: Forever & Always</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                       <div className="h-3 w-3 rounded-full bg-[#0f0506] -ml-10 shadow-inner" />
                       <div className="flex-1 border-t-2 border-dashed border-yellow-900/50" />
                       <div className="h-3 w-3 rounded-full bg-[#0f0506] -mr-10 shadow-inner" />
                    </div>

                    <div className="relative group/code">
                      <div className="absolute -inset-2 bg-yellow-500/10 blur-md opacity-0 group-hover/code:opacity-100 transition" />
                      <div className="relative py-3 px-4 border border-yellow-600/30 rounded-xl bg-gradient-to-b from-zinc-900 to-black text-yellow-500 font-mono text-[10px] tracking-[0.2em] shadow-lg">
                        LOVE-{timeTogether.y}Y-FOREVER
                      </div>
                    </div>
                    
                    <p className="mt-4 text-[7px] text-zinc-600 uppercase tracking-[0.4em] font-bold">Non-Transferable • High Value</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* UPDATED BUTTON: "RESTART" instead of "CLOSE" */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClose}
              className="relative z-50 px-8 py-3 bg-white/5 border border-white/10 rounded-full text-zinc-500 text-[10px] uppercase tracking-widest hover:text-rose-500 hover:bg-rose-500/5 transition-all cursor-pointer"
            >
              Restart Experience 🔄
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}