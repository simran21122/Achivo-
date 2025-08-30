import { motion } from "framer-motion";
import { Award, BadgeCheck, GraduationCap, Rocket, Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 1, 0.21, 1] } },
};

const float = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

function CelebrationGraphic() {
  return (
    <div className="relative mx-auto max-w-xl">
      <div className="absolute -inset-8 -z-10 bg-gradient-to-tr from-violet-500/20 via-fuchsia-500/20 to-sky-500/20 blur-2xl rounded-3xl" />
      <div className="rounded-2xl border bg-card shadow-sm p-5">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 grid place-content-center text-white font-bold">SP</div>
          <div>
            <p className="font-semibold">Samira Patel</p>
            <p className="text-xs text-muted-foreground">Grade 11 • Science Club</p>
          </div>
          <div className="ml-auto inline-flex items-center gap-1 text-violet-600 dark:text-violet-400">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-xs font-semibold">XP 1,250</span>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <motion.div variants={float} animate="animate" className="rounded-xl border bg-background p-3 flex items-center gap-2">
            <BadgeCheck className="text-emerald-500" />
            <div>
              <p className="text-xs font-medium">Math Olympiad</p>
              <p className="text-[10px] text-muted-foreground">Gold Badge</p>
            </div>
          </motion.div>
          <motion.div variants={float} animate="animate" className="rounded-xl border bg-background p-3 flex items-center gap-2">
            <Award className="text-amber-500" />
            <div>
              <p className="text-xs font-medium">Essay Contest</p>
              <p className="text-[10px] text-muted-foreground">Top 3</p>
            </div>
          </motion.div>
          <motion.div variants={float} animate="animate" className="rounded-xl border bg-background p-3 flex items-center gap-2">
            <GraduationCap className="text-sky-500" />
            <div>
              <p className="text-xs font-medium">GPA Tracker</p>
              <p className="text-[10px] text-muted-foreground">3.9 / 4.0</p>
            </div>
          </motion.div>
        </div>
        <div className="mt-5">
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "78%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-sky-500"
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Portfolio completeness</p>
        </div>
      </div>
      <motion.div variants={float} animate="animate" className="absolute -top-5 -right-3 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur border px-3 py-1.5 text-xs shadow-sm">
        <span className="inline-flex items-center gap-1 text-violet-600 dark:text-violet-400"><Star className="h-3 w-3" /> +50 XP</span>
      </motion.div>
      <motion.div variants={float} animate="animate" className="absolute -bottom-4 -left-4 rounded-xl bg-white/70 dark:bg-white/10 backdrop-blur border px-3 py-2 text-xs shadow-sm">
        <span className="inline-flex items-center gap-1"><Award className="h-3 w-3 text-amber-500" /> New Badge</span>
      </motion.div>
    </div>
  );
}

export default function Index() {
  return (
    <div id="home" className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[780px] rounded-full bg-gradient-to-tr from-violet-500/20 via-fuchsia-500/20 to-sky-500/20 blur-3xl" />
      </div>

      <section className="container pt-16 md:pt-24 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight"
          >
            Showcase Your Achievements, Build Your Future
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground max-w-prose"
          >
            Empowering students and institutions with a beautiful, gamified portfolio platform to recognize success and inspire growth.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="mt-8 text-sm text-muted-foreground"
          >
            <p>No buttons. Scroll to explore the platform preview below.</p>
          </motion.div>
        </div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.25 }}
          className=""
        >
          <CelebrationGraphic />
        </motion.div>
      </section>

      <section id="features" className="container py-14">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs mb-4">
              <Rocket className="h-3.5 w-3.5 text-fuchsia-600" /> Level Up
            </div>
            <h2 className="text-2xl md:text-4xl font-bold">Earn XP, Collect Badges, Climb the Leaderboard!</h2>
            <p className="mt-3 text-muted-foreground">Recognize. Celebrate. Inspire.</p>
          </motion.div>
          <div className="mt-10">
            <CelebrationGraphic />
          </div>
        </div>
      </section>

      <section id="closing" className="relative py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[680px] w-[980px] rounded-full bg-gradient-to-tr from-violet-500/25 via-fuchsia-500/25 to-sky-500/25 blur-3xl" />
        </div>
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="rounded-3xl border bg-gradient-to-br from-background/70 to-background/30 backdrop-blur p-10 md:p-16 text-center shadow-lg"
          >
            <h3 className="text-2xl md:text-4xl font-extrabold">Your Journey, Your Achievements, Your Story.</h3>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">A simple, inspiring space to highlight what makes you, you.</p>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
