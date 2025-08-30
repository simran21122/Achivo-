import { motion, useAnimation } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, BadgeCheck, Star, GraduationCap, Sparkles } from "lucide-react";

const DURATION = 5000;
const TAGLINE = "Showcase Your Achievements, Build Your Future";

function useTyped(text: string, startDelay = 1200, speed = 22) {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    const timeouts: number[] = [];
    const start = window.setTimeout(() => {
      for (let i = 0; i < text.length; i++) {
        const t = window.setTimeout(() => setTyped((p) => p + text[i]), i * speed);
        timeouts.push(t);
      }
    }, startDelay);
    timeouts.push(start);
    return () => timeouts.forEach((t) => clearTimeout(t));
  }, [text, startDelay, speed]);
  return typed;
}

export default function Splash() {
  const navigate = useNavigate();
  const controls = useAnimation();
  const typed = useTyped(TAGLINE);

  // Auto navigate after 5s
  useEffect(() => {
    const t = setTimeout(() => navigate("/home"), DURATION);
    return () => clearTimeout(t);
  }, [navigate]);

  // Master animation timeline
  useEffect(() => {
    (async () => {
      await controls.start({ opacity: [0, 1], scale: [0.96, 1.04], transition: { duration: 2, ease: [0.16, 1, 0.3, 1] } });
      await controls.start({ filter: ["drop-shadow(0 0 0px rgba(168,85,247,0))", "drop-shadow(0 0 24px rgba(168,85,247,.45))"], transition: { duration: 2 } });
      await controls.start({ opacity: 0, transition: { duration: 1 } });
    })();
  }, [controls]);

  // Particles setup
  const particles = useMemo(() => Array.from({ length: 28 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 3 + 2,
    delay: Math.random() * 4,
  })), []);

  return (
    <div className="relative min-h-dvh overflow-hidden bg-black">
      {/* Background gradient + moving waves */}
      <div aria-hidden className="fixed inset-0 z-0 bg-black" />
      <motion.div
        aria-hidden
        className="fixed inset-0 z-0 opacity-70"
        animate={{ background:
          [
            "radial-gradient(1200px 600px at 10% 10%, rgba(59,7,100,.35), transparent), radial-gradient(900px 500px at 90% 80%, rgba(37,99,235,.35), transparent)",
            "radial-gradient(1200px 600px at 20% 30%, rgba(37,99,235,.35), transparent), radial-gradient(900px 500px at 80% 70%, rgba(59,7,100,.35), transparent)",
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="pointer-events-none fixed z-0 rounded-full"
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size, background: "rgba(147,197,253,.6)" }}
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Center logo and orbiting icons */}
      <div className="relative z-10 grid place-items-center min-h-dvh">
        <motion.div className="relative">
          <motion.h1
            className="text-6xl md:text-7xl font-extrabold tracking-tight text-white"
            animate={controls}
          >
            Achievo
          </motion.h1>
          {/* Orbit ring */}
          <motion.div
            aria-hidden
            className="absolute -inset-16 md:-inset-24 rounded-full"
            style={{ border: "1px solid rgba(99,102,241,.3)" }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          />

          {/* Orbiting icons */}
          <motion.div className="absolute -top-10 left-1/2 -translate-x-1/2">
            <Star className="h-6 w-6 text-indigo-400 drop-shadow" />
          </motion.div>
          <motion.div className="absolute -bottom-10 left-1/3">
            <Award className="h-6 w-6 text-fuchsia-400 drop-shadow" />
          </motion.div>
          <motion.div className="absolute -right-10 top-1/2 -translate-y-1/2">
            <BadgeCheck className="h-6 w-6 text-sky-400 drop-shadow" />
          </motion.div>
          <motion.div className="absolute -left-10 top-1/2 -translate-y-1/2">
            <GraduationCap className="h-6 w-6 text-violet-400 drop-shadow" />
          </motion.div>
        </motion.div>

        {/* Tagline with typing */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 text-center text-lg md:text-2xl text-indigo-200"
        >
          <span className="[text-shadow:0_0_12px_rgba(99,102,241,.5)]">
            {typed}
            <span className="inline-block w-2 h-5 md:h-6 align-middle bg-indigo-300 ml-0.5 animate-pulse" />
          </span>
        </motion.p>
      </div>

      {/* Global fade out right before redirect */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-20 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0, 0.8] }}
        transition={{ duration: DURATION / 1000, times: [0, 0.7, 0.8, 1], ease: "easeInOut" }}
      />
    </div>
  );
}
