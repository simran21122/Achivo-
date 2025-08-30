import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Msg = { role: "user" | "assistant"; text: string };

export default function Companion() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", text: "Hi! I'm your AI companion. Ask me about next steps to boost your portfolio." },
  ]);
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    const user: Msg = { role: "user", text };
    const reply: Msg = { role: "assistant", text: suggest(text) };
    setMessages((m) => [...m, user, reply]);
    setText("");
  };

  return (
    <AppLayout>
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Profile Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-sm text-muted-foreground">Strengths</div>
            <div className="flex flex-wrap gap-2">
              {['React', 'AI/ML', 'Leadership'].map((k) => (
                <Badge key={k} variant="secondary" className="rounded-full">{k}</Badge>
              ))}
            </div>
            <div className="text-sm text-muted-foreground mt-3">Gaps</div>
            <div className="flex flex-wrap gap-2">
              {['Cloud', 'Publications'].map((k) => (
                <Badge key={k} variant="outline" className="rounded-full">{k}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Chat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-96 flex-col gap-3 overflow-y-auto rounded-md border p-4">
              {messages.map((m, i) => (
                <div key={i} className={`max-w-[80%] rounded-2xl px-4 py-2 ${m.role === 'user' ? 'self-end bg-primary text-primary-foreground' : 'self-start bg-secondary text-secondary-foreground'}`}>{m.text}</div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask for suggestions..." onKeyDown={(e) => { if (e.key === 'Enter') send(); }} />
              <Button onClick={send}>Send</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

function suggest(t: string) {
  const s = t.toLowerCase();
  if (s.includes('intern')) return 'Apply to 3 internships this week. Recommended: DevLabs SWE, CloudOps Intern.';
  if (s.includes('hack')) return 'Join the OpenAI Student Challenge and the State Hackathon next month.';
  if (s.includes('paper') || s.includes('research')) return 'Start a short survey paper on LLM safety. I can draft an outline for you.';
  return 'Consider attending an advanced React workshop and contributing to an open-source repo.';
}
