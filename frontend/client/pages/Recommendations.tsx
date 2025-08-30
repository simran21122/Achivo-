import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const recs = [
  { type: "Hackathon", title: "OpenAI Student Challenge", desc: "Build AI apps and win prizes.", deadline: "Mar 30, 2025" },
  { type: "Internship", title: "Summer SWE at DevLabs", desc: "Work on real-world projects.", deadline: "Apr 10, 2025" },
  { type: "Research", title: "NLP Paper Collaboration", desc: "Join a research group on LLMs.", deadline: "Apr 05, 2025" },
  { type: "Workshop", title: "Advanced React Patterns", desc: "Level-up your React skills.", deadline: "Apr 02, 2025" },
];

export default function Recommendations() {
  return (
    <AppLayout>
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Personalized Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Carousel opts={{ align: "start" }}>
              <CarouselContent>
                {recs.map((r, i) => (
                  <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                    <div className="rounded-xl border p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{r.title}</h3>
                        <Badge variant="secondary" className="rounded-full">{r.type}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Deadline: {r.deadline}</span>
                        <Button>Apply Now</Button>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
