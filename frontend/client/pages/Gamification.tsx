import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Crown } from "lucide-react";

const top = [
  { rank: 1, name: "Aarav Sharma", points: 1820 },
  { rank: 2, name: "Isha Verma", points: 1710 },
  { rank: 3, name: "Rohan Gupta", points: 1650 },
  { rank: 4, name: "Neha Singh", points: 1490 },
];

export default function Gamification() {
  return (
    <AppLayout>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary"><Trophy /></div>
              <div>
                <div className="text-xl font-bold">Simran Patra</div>
                <div className="text-sm text-muted-foreground">Level 5 • 700 XP</div>
              </div>
            </div>
            <Progress value={72} />
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-full"><Medal className="mr-1" /> Hackathon Pro</Badge>
              <Badge variant="secondary" className="rounded-full"><Medal className="mr-1" /> Researcher</Badge>
              <Badge variant="secondary" className="rounded-full"><Medal className="mr-1" /> Volunteer</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {top.map((s) => (
              <div key={s.rank} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className={`grid h-8 w-8 place-items-center rounded-full ${s.rank === 1 ? 'bg-amber-100 text-amber-600' : s.rank === 2 ? 'bg-slate-100 text-slate-600' : s.rank === 3 ? 'bg-orange-100 text-orange-600' : 'bg-secondary text-secondary-foreground'}`}>
                    {s.rank === 1 ? <Crown /> : s.rank === 2 ? <Award /> : s.rank === 3 ? <Medal /> : s.rank}
                  </div>
                  <div>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.points} pts</div>
                  </div>
                </div>
                <Badge variant="outline" className="rounded-full">Rank #{s.rank}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
