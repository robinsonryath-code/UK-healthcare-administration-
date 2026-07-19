import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Available Jobs" },
    { href: "/gallery", label: "Gallery" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded bg-primary text-primary-foreground flex items-center justify-center font-serif text-xl font-bold group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
            UK
          </div>
          <span className="font-serif font-semibold text-xl tracking-tight hidden sm:inline-block">
            Agency Recruitment
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary relative py-2",
                location === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
              {location === link.href && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/jobs" className={cn("hidden sm:inline-flex", location === '/jobs' ? 'pointer-events-none opacity-0' : '')}>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Find Jobs
            </Button>
          </Link>
          <Link href="/apply">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Apply Now
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
