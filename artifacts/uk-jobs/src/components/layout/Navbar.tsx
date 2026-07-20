import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Available Jobs" },
    { href: "/gallery", label: "Gallery" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-secondary via-accent to-primary" />

      <div className="bg-white/95 backdrop-blur-md border-b border-border/60 shadow-sm shadow-black/5">
        <div className="container mx-auto px-4 md:px-8 h-18 flex items-center justify-between py-3">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-serif text-lg font-bold shadow-md group-hover:shadow-primary/30 transition-shadow">
              UK
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-secondary border-2 border-white" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-serif font-bold text-lg text-primary leading-tight tracking-tight">
                Agency Recruitment
              </span>
              <span className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase">
                UK Healthcare Specialists
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  location === link.href
                    ? "bg-primary/8 text-primary"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/jobs">
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/8 font-medium">
                Find Jobs
              </Button>
            </Link>
            <Link href="/apply">
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-white font-semibold px-5 shadow-md shadow-accent/20 hover:shadow-accent/30 transition-all">
                Apply Now →
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border/60 bg-white px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  location === link.href
                    ? "bg-primary text-white"
                    : "text-foreground hover:bg-primary/5"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/apply" onClick={() => setMobileOpen(false)}>
              <Button className="w-full mt-2 bg-accent hover:bg-accent/90 text-white font-semibold">
                Apply Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
