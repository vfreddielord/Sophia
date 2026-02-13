import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

export default function LockScreen({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("locked");
  const [shake, setShake] = useState(false);
  const [time, setTime] = useState(new Date());
  const [hint, setHint] = useState("Hint: We say this before going to sleep");
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const SECRET = "iloveyou";

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const moveX = (clientX - window.innerWidth / 2) / 25;
    const moveY = (clientY - window.innerHeight / 2) / 25;
    mouseX.set(moveX);
    mouseY.set(moveY);
  };

  const handleUnlock = () => {
    const input = password.toLowerCase().trim();
    if (input === SECRET) {
      setStatus("success");
      setTimeout(() => {
        onUnlock();
      }, 12500);
    } else {
      if (input === "ily" || input === "i love u") {
        setHint("Use the full words, silly! ❤️");
      } else if (input.includes("night")) {
        setHint("Close! But I want to hear those 3 words... 🥺");
      } else {
        setHint("Try again, my love...");
      }
      
      setShake(true);
      setPassword("");
      setTimeout(() => {
        setShake(false);
        setHint("Hint: We say this before going to sleep");
      }, 2000);
    }
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="h-screen w-full flex flex-col items-center justify-center bg-[#0f0506] relative overflow-hidden font-sans text-white touch-none"
    >
      <motion.div 
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        style={{
          background: `radial-gradient(600px circle at calc(50% + ${springX.get()}px) calc(50% + ${springY.get()}px), rgba(225,29,72,0.15), transparent 80%)`
        }}
      />

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: "110vh" }}
            animate={{ 
              opacity: [0, 0.5, 0], 
              y: ["110vh", "-10vh"], 
            }}
            transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: i * 0.8 }}
            className="absolute text-rose-600/30 text-xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {status === "locked" ? (
          <motion.div
            key="lock-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
            className="z-10 flex flex-col items-center px-6 w-full max-w-md"
          >
            <motion.div className="mb-12 text-center">
              <h2 className="text-7xl font-thin tracking-tighter mb-2">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </h2>
              <p className="text-rose-200/60 uppercase tracking-[0.4em] text-xs">
                {time.toLocaleDateString([], { month: 'long', day: 'numeric' })}
              </p>
            </motion.div>

            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                filter: ["drop-shadow(0 0 10px rgba(225,29,72,0.2))", "drop-shadow(0 0 25px rgba(225,29,72,0.6))", "drop-shadow(0 0 10px rgba(225,29,72,0.2))"]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-6xl mb-12"
            >
              🔒
            </motion.div>
            
            <h1 className="text-xl font-light text-rose-100 tracking-[0.2em] uppercase mb-8 text-center px-4">
              Private Access for <span className="font-bold text-rose-500">My Only One</span>
            </h1>
            
            <div className="relative group w-full px-8 md:px-12">
              <motion.input
                animate={shake ? { x: [-10, 10, -10, 10, 0], backgroundColor: "rgba(255,0,0,0.1)" } : {}}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                placeholder={hint}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white text-center focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-zinc-500 placeholder:text-sm backdrop-blur-sm"
              />
            </div>
            
            <button
              onClick={handleUnlock}
              className="mt-10 px-10 py-3 bg-white/10 hover:bg-rose-600 border border-white/20 hover:border-rose-500 text-white font-medium rounded-full transition-all shadow-xl uppercase tracking-widest text-xs active:scale-95 cursor-pointer"
            >
              Unlock My Heart
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="unlocking"
            className="z-50 flex flex-col items-center justify-center"
          >
            <div className="relative h-24 flex items-center justify-center mb-8">
              {[
                { t: "Verification Successful... ", d: 0 },
                { t: "Scanning the universe for beauty...", d: 1.5 },
                { t: "Match found: You. It's always been you. ✨", d: 3.0 },
                { t: "Analyzing heart rate... 📈", d: 4.5 },
                { t: "Result: 100% In love with you. 🥰", d: 6.0 },
                { t: "Gathering all the hugs and kisses...", d: 7.5 },
                { t: "Opening my heart’s secret vault... 🗝️", d: 9.0 },
                { t: "I Love You Always & Forever. ❤️", d: 10.5 }
              ].map((msg, i) => (
                <motion.p
                  key={msg.t}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
                  transition={{ delay: msg.d, duration: 1.5, ease: "easeInOut" }}
                  className="absolute text-rose-100 tracking-[0.15em] uppercase text-xs sm:text-sm text-center w-[90vw] max-w-[500px] font-medium drop-shadow-[0_0_12px_rgba(225,29,72,0.9)]"
                >
                  {msg.t}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ 
                scale: [0, 1.2, 1, 1.5, 120], 
                rotate: [ -180, 0, 0, 10, 20],
                filter: ["blur(0px)", "blur(0px)", "blur(0px)", "blur(4px)", "blur(20px)"]
              }}
              transition={{ 
                delay: 11.5, 
                duration: 2.5, 
                ease: "easeIn",
                times: [0, 0.2, 0.4, 0.6, 1] 
              }}
              className="text-9xl text-rose-500"
            >
              ❤️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}