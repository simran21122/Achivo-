import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "@/components/theme-provider";
import { DarkModeToggle } from "@/components/dark-mode-toggle";
import Splash from "./pages/Splash";

const queryClient = new QueryClient();

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="#home" className="inline-flex items-center gap-2 font-extrabold text-lg">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500" />
          Achievo
        </a>
        <DarkModeToggle />
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="container py-8 flex items-center gap-3">
        <span className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500" />
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Achievo. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Layout() {
  const location = useLocation();
  const isSplash = location.pathname === "/";
  return (
    <div className="min-h-dvh flex flex-col">
      {!isSplash && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/home" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isSplash && <Footer />}
    </div>
  );
}

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
