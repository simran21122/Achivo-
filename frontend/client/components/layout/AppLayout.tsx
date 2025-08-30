import { PropsWithChildren, useState } from "react";
import { NavLink } from "react-router-dom";
import { Award, BotMessageSquare, ChartPie, ChevronRight, GraduationCap, Menu, Trophy, Upload, Wand2, Sparkles } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/landing", label: "Overview", icon: Sparkles },
  { to: "/", label: "Dashboard", icon: Trophy },
  { to: "/faculty", label: "Faculty", icon: GraduationCap },
  { to: "/reports", label: "Analytics", icon: ChartPie },
  { to: "/upload", label: "AI Upload", icon: Upload },
  { to: "/recommendations", label: "AI Recs", icon: Wand2 },
  { to: "/gamification", label: "Leaderboard", icon: Award },
  { to: "/companion", label: "Companion", icon: BotMessageSquare },
];

export default function AppLayout({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-lg font-bold">
                    <Trophy className="text-primary" /> Achievo
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-4 grid gap-1">
                  {nav.map((item) => (
                    <NavLink key={item.to} to={item.to} className={({ isActive }) => cn("flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-accent", isActive && "bg-accent text-accent-foreground") } onClick={() => setOpen(false)}>
                      <span className="flex items-center gap-2"><item.icon className="h-4 w-4" />{item.label}</span>
                      <ChevronRight className="h-4 w-4" />
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <NavLink to="/" className="flex items-center gap-2 text-lg font-extrabold">
              <Trophy className="h-6 w-6 text-primary" />
              <span>Achievo</span>
            </NavLink>
            <nav className="ml-6 hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                      isActive && "bg-accent text-accent-foreground",
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
