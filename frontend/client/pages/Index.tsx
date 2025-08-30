import { useMemo } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Calendar, CheckCircle2, Clock, FileText, Medal, Sparkles, Star, TrendingUp } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Line, LineChart, XAxis, YAxis } from "recharts";

const achievements = [
  { id: 1, title: "Internship at DevLabs", type: "Internship", points: 120, date: "2025-02-10" },
  { id: 2, title: "React Workshop – Advanced", type: "Workshop", points: 80, date: "2025-01-22" },
  { id: 3, title: "State Hackathon – Finalist", type: "Hackathon", points: 200, date: "2024-12-05" },
  { id: 4, title: "IEEE Paper Published", type: "Research", points: 300, date: "2024-11-12" },
];

const pending = [
  { id: 11, title: "AI/ML Bootcamp", type: "Workshop", submitted: "2025-02-20" },
  { id: 12, title: "Summer Internship – CloudOps", type: "Internship", submitted: "2025-02-18" },
];

export default function Index() {
  const totalPoints = useMemo(() => achievements.reduce((a, b) => a + b.points, 0), []);
  const badges = useMemo(() => 7, []);
  const approved = achievements.length;
  const progress = Math.min(100, Math.round((totalPoints % 1000) / 10));

  const chartData = [
    { month: "Sep", points: 60 },
    { month: "Oct", points: 140 },
    { month: "Nov", points: 220 },
    { month: "Dec", points: 320 },
    { month: "Jan", points: 400 },
    { month: "Feb", points: 520 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex flex-col justify-between gap-4 rounded-xl bg-gradient-to-br from-primary/10 via-accent/40 to-transparent p-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Welcome back, Student!</h1>
            <p className="mt-1 text-muted-foreground">Track your achievements, earn badges, and level up your profile.</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="rounded-full px-3 py-1" variant="secondary"><Sparkles className="mr-1 h-4 w-4" /> Level 5</Badge>
            <div className="hidden h-10 w-px bg-border md:block" />
            <div className="text-right">
              <p className="text-xs text-muted-foreground">XP to next level</p>
              <div className="flex items-center gap-2"><Progress value={progress} className="h-2 w-40" /><span className="text-xs text-muted-foreground">{progress}%</span></div>
            </div>
          </div>
        </motion.div>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Total Points", value: totalPoints, icon: Star, color: "from-violet-500 to-fuchsia-500" },
            { title: "Badges Earned", value: badges, icon: Medal, color: "from-amber-500 to-pink-500" },
            { title: "Approved", value: approved, icon: CheckCircle2, color: "from-emerald-500 to-teal-500" },
          ].map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <Card className="overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{s.title}</CardTitle>
                  <s.icon className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-extrabold">{s.value.toLocaleString()}</div>
                  <div className="mt-3">
                    <div className={"inline-flex items-center gap-1 rounded-md bg-gradient-to-r " + s.color + " px-3 py-1 text-xs text-white shadow-inner"}>
                      <TrendingUp className="h-3.5 w-3.5" /> +12% this month
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Verified Achievements</CardTitle>
                <Badge variant="secondary" className="rounded-full">{achievements.length} items</Badge>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {achievements.map((a) => (
                    <motion.div key={a.id} whileHover={{ y: -2, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="rounded-lg border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold leading-tight">{a.title}</h3>
                          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                            <BadgeCheck className="h-4 w-4 text-emerald-500" /> Verified
                            <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{new Date(a.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <Badge className="rounded-full" variant="outline">{a.type}</Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs"><Award className="h-3.5 w-3.5" /> {a.points} pts</div>
                        <Button size="sm" className="h-8">View Certificate</Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Pending Approval</CardTitle>
                <Badge variant="outline" className="rounded-full">{pending.length}</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                {pending.map((p) => (
                  <div key={p.id} className="flex items-start justify-between rounded-md border p-3">
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" /> Submitted {new Date(p.submitted).toLocaleDateString()}
                      </div>
                    </div>
                    <Badge variant="secondary" className="rounded-full">{p.type}</Badge>
                  </div>
                ))}
                <Button variant="outline" className="w-full"><FileText className="mr-2" />View All Submissions</Button>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Points Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{ points: { label: "Points", color: "hsl(var(--primary))" } }}
                className="h-56"
              >
                <LineChart data={chartData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={8} />
                  <YAxis hide tickLine={false} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent nameKey="points" />} />
                  <Line type="monotone" dataKey="points" stroke="var(--color-points)" strokeWidth={3} dot={false} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Your Rank & Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-extrabold">#12</div>
                  <p className="text-sm text-muted-foreground">in your department</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="rounded-full"><Medal className="mr-1" /> Hackathon</Badge>
                  <Badge variant="secondary" className="rounded-full"><Medal className="mr-1" /> Research</Badge>
                  <Badge variant="secondary" className="rounded-full"><Medal className="mr-1" /> Volunteer</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppLayout>
  );
}
