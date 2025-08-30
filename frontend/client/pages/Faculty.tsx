import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, Line, LineChart, XAxis, YAxis } from "recharts";
import { Check, Filter, Search, X } from "lucide-react";

const initial = [
  { id: 1, name: "Aarav Sharma", dept: "CSE", category: "Workshop", title: "React Workshop – Advanced", date: "2025-02-21", points: 80, status: "Pending" as const },
  { id: 2, name: "Isha Verma", dept: "ECE", category: "Internship", title: "Internship at DevLabs", date: "2025-02-18", points: 120, status: "Pending" as const },
  { id: 3, name: "Rohan Gupta", dept: "ME", category: "Hackathon", title: "RoboRace Nationals – Runner Up", date: "2025-01-30", points: 150, status: "Pending" as const },
];

export default function Faculty() {
  const [rows, setRows] = useState(initial);
  const [dept, setDept] = useState<string>("all");
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => rows.filter(r => (dept === "all" || r.dept === dept) && (cat === "all" || r.category === cat) && (q === "" || r.title.toLowerCase().includes(q.toLowerCase()) || r.name.toLowerCase().includes(q.toLowerCase()))), [rows, dept, cat, q]);

  const approve = (id: number) => setRows(rs => rs.map(r => r.id === id ? { ...r, status: "Approved" } : r));
  const reject = (id: number) => setRows(rs => rs.map(r => r.id === id ? { ...r, status: "Rejected" } : r));

  const miniData = [
    { name: "Mon", value: 2 },
    { name: "Tue", value: 1 },
    { name: "Wed", value: 3 },
    { name: "Thu", value: 2 },
    { name: "Fri", value: 4 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Submissions</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><Filter className="h-4 w-4" />Filters</div>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-4">
            <div className="md:col-span-1">
              <Select value={dept} onValueChange={setDept}>
                <SelectTrigger><SelectValue placeholder="Department" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="CSE">CSE</SelectItem>
                  <SelectItem value="ECE">ECE</SelectItem>
                  <SelectItem value="ME">ME</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-1">
              <Select value={cat} onValueChange={setCat}>
                <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Workshop">Workshop</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                  <SelectItem value="Hackathon">Hackathon</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2 inline-flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by student or title" />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Points</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell>{r.dept}</TableCell>
                      <TableCell><Badge variant="secondary" className="rounded-full">{r.category}</Badge></TableCell>
                      <TableCell className="max-w-[260px] truncate">{r.title}</TableCell>
                      <TableCell>{new Date(r.date).toLocaleDateString()}</TableCell>
                      <TableCell>{r.points}</TableCell>
                      <TableCell>
                        <Badge className="rounded-full" variant={r.status === "Approved" ? "secondary" : r.status === "Rejected" ? "destructive" : "outline"}>{r.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button size="sm" onClick={() => approve(r.id)} className="h-8"><Check className="mr-1 h-4 w-4" />Approve</Button>
                        <Button size="sm" variant="outline" onClick={() => reject(r.id)} className="h-8"><X className="mr-1 h-4 w-4" />Reject</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Approvals This Week</CardTitle></CardHeader>
              <CardContent>
                <ChartContainer config={{ v: { label: "Approvals", color: "hsl(var(--primary))" } }} className="h-28">
                  <BarChart data={miniData}>
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="value" fill="var(--color-v)" radius={[4,4,0,0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Submissions Trend</CardTitle></CardHeader>
              <CardContent>
                <ChartContainer config={{ s: { label: "Submissions", color: "hsl(var(--accent-foreground))" } }} className="h-28">
                  <LineChart data={miniData}>
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="value" stroke="var(--color-s)" strokeWidth={3} dot={false} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
