import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, Legend } from "recharts";
import { Download } from "lucide-react";

const deptData = [
  { dept: "CSE", points: 1520 },
  { dept: "ECE", points: 980 },
  { dept: "ME", points: 880 },
  { dept: "CE", points: 640 },
];

const yearData = [
  { year: "2021", points: 450 },
  { year: "2022", points: 760 },
  { year: "2023", points: 980 },
  { year: "2024", points: 1320 },
  { year: "2025", points: 1580 },
];

export default function Reports() {
  return (
    <AppLayout>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Department-wise Points</CardTitle>
            <Button variant="outline"><Download className="mr-2 h-4 w-4" />Download NAAC Report</Button>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ points: { label: "Points", color: "hsl(var(--primary))" } }} className="h-72">
              <BarChart data={deptData}>
                <XAxis dataKey="dept" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="points" fill="var(--color-points)" radius={[6,6,0,0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Year-wise Growth</CardTitle>
            <Button><Download className="mr-2 h-4 w-4" />Download NIRF Report</Button>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ g: { label: "Points", color: "hsl(var(--accent-foreground))" } }} className="h-72">
              <LineChart data={yearData}>
                <XAxis dataKey="year" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend content={<ChartLegendContent />} />
                <Line type="monotone" dataKey="points" stroke="var(--color-g)" strokeWidth={3} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
