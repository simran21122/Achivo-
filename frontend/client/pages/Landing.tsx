import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Bot, ChartPie, ClipboardCheck, MessageSquare, Rocket, School, Sparkles, Trophy, Upload } from "lucide-react";

const features = [
  { title: "Student Dashboard", to: "/", icon: Trophy, desc: "Verified achievements, pending approvals, quick stats, and progress." },
  { title: "Faculty/Admin", to: "/faculty", icon: School, desc: "Approve/Reject submissions with powerful filters and mini analytics." },
  { title: "Institution Analytics", to: "/reports", icon: ChartPie, desc: "Department and year-wise insights with exportable NAAC/NIRF reports." },
  { title: "AI Certificate Upload", to: "/upload", icon: Upload, desc: "Drag & drop certificates with AI type detection and keyword extraction." },
  { title: "AI Recommendations", to: "/recommendations", icon: Rocket, desc: "Personalized suggestions: hackathons, internships, papers." },
  { title: "Gamification & Leaderboards", to: "/gamification", icon: Award, desc: "XP, badges, ranks, and leaderboards to keep students motivated." },
  { title: "AI Student Companion", to: "/companion", icon: MessageSquare, desc: "Chat assistant with personalized guidance and next steps." },
];

export default function Landing() {
  return (
    <AppLayout>
      <section className="space-y-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="rounded-2xl border bg-gradient-to-br from-primary/10 via-accent/50 to-transparent p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"><Sparkles className="h-4 w-4" /> Modern, student-friendly platform</div>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">Showcase achievements. Unlock opportunities.</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">Track and verify achievements, generate reports, get AI recommendations, and climb the leaderboard — all in one smooth experience.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <NavLink to="/"><Button>Open Dashboard</Button></NavLink>
                <NavLink to="/upload"><Button variant="outline"><ClipboardCheck className="mr-2" />Upload a Certificate</Button></NavLink>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[Trophy, Upload, Award, Bot].map((I, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="grid place-items-center rounded-xl border bg-card p-6 shadow-sm">
                  <I className="h-8 w-8 text-primary" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={f.to} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
              <NavLink to={f.to} className="block">
                <Card className="h-full transition hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2">
                        <f.icon className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold">{f.title}</h3>
                      </div>
                      <Badge variant="secondary" className="rounded-full">Explore</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              </NavLink>
            </motion.div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
