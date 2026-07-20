import { Link } from "wouter";
import {
  ArrowRight, Plane, ShieldCheck, Heart, MapPin, PoundSterling,
  Clock, Award, Stethoscope, Brain, FileText, Users, FlaskConical,
  Activity, UserCog, CheckCircle2, ClipboardList, Handshake, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useListJobs, getListJobsQueryKey } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FaWhatsapp, FaTelegram, FaXTwitter } from "react-icons/fa6";

const CATEGORIES = [
  { name: "Doctors & GPs", description: "Salaried GPs, consultants, specialty doctors and registrars.", icon: Stethoscope, gradient: "from-blue-500 to-blue-700", light: "bg-blue-50 text-blue-700" },
  { name: "Nursing & Midwifery", description: "Staff nurses, A&E nurses, registered nurses, and midwives.", icon: Heart, gradient: "from-rose-500 to-rose-700", light: "bg-rose-50 text-rose-700" },
  { name: "Allied Health Professionals", description: "Physiotherapists, occupational therapists, radiographers.", icon: Activity, gradient: "from-emerald-500 to-emerald-700", light: "bg-emerald-50 text-emerald-700" },
  { name: "Healthcare Scientists", description: "Biomedical scientists, clinical laboratory, and pharmacists.", icon: FlaskConical, gradient: "from-violet-500 to-violet-700", light: "bg-violet-50 text-violet-700" },
  { name: "Mental Health Specialists", description: "Consultant psychiatrists, RMNs, CAMHS and psychologists.", icon: Brain, gradient: "from-amber-500 to-amber-700", light: "bg-amber-50 text-amber-700" },
  { name: "Administrative & Clerical", description: "Medical secretaries, safeguarding specialists, hospital admin.", icon: FileText, gradient: "from-slate-500 to-slate-700", light: "bg-slate-50 text-slate-700" },
  { name: "Social Care Roles", description: "Social workers, health and social care, community support.", icon: Users, gradient: "from-teal-500 to-teal-700", light: "bg-teal-50 text-teal-700" },
  { name: "Healthcare Assistant", description: "Care home assistants, support workers, personal care roles.", icon: UserCog, gradient: "from-indigo-500 to-indigo-700", light: "bg-indigo-50 text-indigo-700" },
];

const STEPS = [
  { number: "01", icon: ClipboardList, title: "Submit Your Application", description: "Fill in our simple online form with your qualifications, experience, and the UK role you're targeting. Takes under 10 minutes." },
  { number: "02", icon: Handshake, title: "Meet Your Recruiter", description: "A dedicated consultant contacts you within 48 hours to discuss the best matching positions and walk you through the visa process." },
  { number: "03", icon: Plane, title: "Relocate & Start Work", description: "We handle visa sponsorship, employer liaison, and relocation support so you land in the UK ready to begin your new career." },
];

const COUNTRIES = ["🇵🇭 Philippines", "🇮🇳 India", "🇳🇬 Nigeria", "🇬🇭 Ghana", "🇵🇰 Pakistan", "🇿🇦 South Africa", "🇰🇪 Kenya", "🇪🇹 Ethiopia", "🇺🇬 Uganda", "🇿🇼 Zimbabwe"];

const CATEGORY_COLORS: Record<string, string> = {
  "Doctors & GPs": "bg-blue-50 text-blue-700 border-blue-100",
  "Nursing & Midwifery": "bg-rose-50 text-rose-700 border-rose-100",
  "Allied Health Professionals": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Healthcare Scientists": "bg-violet-50 text-violet-700 border-violet-100",
  "Mental Health Specialists": "bg-amber-50 text-amber-700 border-amber-100",
  "Administrative & Clerical": "bg-slate-50 text-slate-700 border-slate-100",
  "Social Care Roles": "bg-teal-50 text-teal-700 border-teal-100",
  "Healthcare Assistant": "bg-indigo-50 text-indigo-700 border-indigo-100",
};

export default function Home() {
  const { data: jobs, isLoading } = useListJobs({ query: { queryKey: getListJobsQueryKey() } });
  const featuredJobs = jobs?.slice(0, 3) || [];

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[92vh] flex items-center overflow-hidden bg-primary">

        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=2800&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
        </div>

        {/* Decorative orbs */}
        <div className="absolute top-[10%] right-[5%] w-72 h-72 rounded-full bg-secondary/20 blur-3xl float-slow pointer-events-none" />
        <div className="absolute bottom-[15%] right-[20%] w-48 h-48 rounded-full bg-accent/15 blur-2xl float-med pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — copy */}
            <div className="space-y-8">
              {/* Live badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-white text-sm font-medium">
                <span className="flex h-2.5 w-2.5 rounded-full bg-green-400 ring-4 ring-green-400/30 animate-pulse" />
                Now Recruiting · Tier 2 Visa Sponsorship Available
              </div>

              <h1 className="font-serif font-bold leading-[1.08] tracking-tight text-white" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.8rem)' }}>
                Your Healthcare Career{" "}
                <span className="shimmer-text">in the United Kingdom</span>{" "}
                Starts Here
              </h1>

              <p className="text-xl text-white/75 leading-relaxed font-light max-w-lg">
                We connect international healthcare professionals with NHS trusts and private facilities across the UK — handling visas, relocation, and your first day.
              </p>

              {/* Trust bullets */}
              <div className="flex flex-col sm:flex-row gap-4 text-white/80 text-sm font-medium">
                {["Full-time permanent contracts", "Competitive NHS salaries", "Complete relocation package"].map(t => (
                  <span key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />{t}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link href="/jobs">
                  <Button size="lg" className="h-14 px-8 text-base font-semibold bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-xl shadow-secondary/30 hover:shadow-secondary/40 transition-all">
                    Browse All Jobs
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/apply">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base font-semibold border-white/40 text-white hover:bg-white hover:text-primary transition-all">
                    Apply Now
                  </Button>
                </Link>
              </div>

              {/* Social reach */}
              <div className="flex items-center gap-4 pt-2">
                <span className="text-white/50 text-xs uppercase tracking-widest font-medium">Find us on</span>
                <a href="https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                  <FaWhatsapp className="w-4 h-4" />
                </a>
                <a href="https://t.me/giantDigitalcenter" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[#0088cc] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                  <FaTelegram className="w-4 h-4" />
                </a>
                <a href="https://x.com/RobinsonRyath" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                  <FaXTwitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right — floating stat cards */}
            <div className="hidden lg:grid grid-cols-2 gap-5">
              {[
                { label: "Job Categories", value: "8", sub: "across all disciplines", icon: Award },
                { label: "Salary Range", value: "£26k–£120k", sub: "competitive NHS pay", icon: PoundSterling },
                { label: "Visa Sponsorship", value: "100%", sub: "Tier 2 Skilled Worker", icon: ShieldCheck },
                { label: "Employment Type", value: "Full-Time", sub: "permanent contracts", icon: Clock },
              ].map(({ label, value, sub, icon: Icon }, i) => (
                <div
                  key={label}
                  className={`glass-card rounded-2xl p-6 space-y-3 ${i === 1 ? 'mt-8' : ''} ${i === 3 ? '-mt-8' : ''}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="font-serif font-bold text-2xl text-white">{value}</div>
                  <div>
                    <div className="text-white font-medium text-sm">{label}</div>
                    <div className="text-white/50 text-xs">{sub}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" style={{ height: 60 }}>
            <path d="M0,80 C360,20 1080,20 1440,80 L1440,80 L0,80 Z" fill="hsl(210 30% 98%)" />
          </svg>
        </div>
      </section>

      {/* ── COUNTRIES TICKER ─────────────────────────────────────── */}
      <div className="w-full bg-white border-b border-border py-5 overflow-hidden">
        <div className="flex items-center gap-3 mb-2 container mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold shrink-0">
            Candidates recruited from
          </span>
        </div>
        <div className="flex gap-6 overflow-x-auto px-4 md:px-8 no-scrollbar pb-1">
          {COUNTRIES.map(c => (
            <span key={c} className="shrink-0 text-sm font-medium text-foreground/70 whitespace-nowrap bg-muted px-4 py-2 rounded-full">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-secondary/15 text-secondary-foreground border-secondary/20 font-semibold">Simple Process</Badge>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-5">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              From your home country to your first shift in the UK — we handle every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className={`relative ${i < 2 ? 'md:step-line' : ''}`}>
                  <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col gap-5 group">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="font-serif font-bold text-4xl text-primary/10 leading-none">{step.number}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-primary">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/apply">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 h-13 shadow-lg shadow-primary/20">
                Start Your Application
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── JOB CATEGORIES ───────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white border-y border-border/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Badge className="mb-4 bg-primary/8 text-primary border-primary/15 font-semibold">Browse by Specialty</Badge>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-5">Main Job Categories</h2>
            <p className="text-lg text-muted-foreground">
              We recruit across all major healthcare disciplines — from frontline clinical roles to essential support services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link href={`/jobs?category=${encodeURIComponent(cat.name)}`} key={cat.name}>
                  <div className="group relative h-full bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden cursor-pointer">
                    {/* Top accent strip */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${cat.gradient}`} />
                    <div className="p-6 flex flex-col gap-4 h-full">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.light}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-bold text-primary text-lg mb-2 leading-snug group-hover:text-accent transition-colors">
                          {cat.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
                      </div>
                      <div className="flex items-center gap-1 text-accent text-sm font-semibold">
                        View Jobs <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY UK AGENCY RECRUITMENT ────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-5 bg-accent/10 text-accent border-accent/15 font-semibold">Why Choose Us</Badge>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                The Trusted Bridge Between You and the NHS
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                We've built our reputation on one thing: getting international healthcare professionals into the right UK roles — quickly, ethically, and with full support from day one.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Plane, title: "Visa & Relocation Support", desc: "We sponsor Tier 2 Skilled Worker Visas and guide you through every immigration step." },
                  { icon: ShieldCheck, title: "Verified NHS Employers", desc: "We partner exclusively with CQC-regulated NHS trusts and reputable private healthcare providers." },
                  { icon: Heart, title: "Career Progression", desc: "Competitive salaries, CPD opportunities, and a genuine pathway to long-term UK residency." },
                  { icon: Star, title: "Dedicated Consultants", desc: "A named recruiter who knows your file and answers your questions throughout the process." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-primary mb-1">{title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image block */}
            <div className="relative hidden lg:block">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1200&auto=format&fit=crop"
                  alt="Healthcare professionals"
                  className="w-full h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent rounded-3xl" />
              </div>
              {/* Floating stat badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4 border border-border">
                <div className="w-12 h-12 rounded-xl bg-secondary/15 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-serif font-bold text-2xl text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Visa Sponsorship Rate</div>
                </div>
              </div>
              {/* Floating nationality badge */}
              <div className="absolute -top-6 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-border">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-medium">Hiring From</div>
                <div className="flex gap-1 text-xl">🇵🇭 🇮🇳 🇳🇬 🇬🇭 🇵🇰</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED JOBS ─────────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white border-t border-border/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge className="mb-4 bg-primary/8 text-primary border-primary/15 font-semibold">Latest Openings</Badge>
              <h2 className="font-serif text-4xl font-bold text-primary mb-3">Current Opportunities</h2>
              <p className="text-lg text-muted-foreground max-w-xl">
                Fresh positions across all healthcare disciplines — all with visa sponsorship included.
              </p>
            </div>
            <Link href="/jobs">
              <Button variant="outline" className="group border-primary/30 text-primary hover:bg-primary hover:text-white transition-all shrink-0">
                View All Positions
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-80 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : featuredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredJobs.map(job => {
                const colorClass = CATEGORY_COLORS[job.category] || "bg-blue-50 text-blue-700 border-blue-100";
                return (
                  <Link href={`/jobs/${job.id}`} key={job.id}>
                    <div className="group bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer">
                      {/* Category color top bar */}
                      <div className={`px-6 pt-5 pb-4 border-b border-border/50`}>
                        <div className="flex justify-between items-center gap-2 flex-wrap">
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${colorClass}`}>
                            {job.category}
                          </span>
                          {job.visa_sponsorship && (
                            <span className="text-xs font-medium px-3 py-1 rounded-full bg-secondary/15 text-secondary-foreground border border-secondary/20">
                              ✓ Visa Sponsored
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col gap-4">
                        <h3 className="font-serif text-xl font-bold text-primary leading-snug group-hover:text-accent transition-colors">
                          {job.title}
                        </h3>

                        <div className="space-y-2.5 text-muted-foreground">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-primary/50 shrink-0" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm font-medium text-primary">
                            <PoundSterling className="w-4 h-4 shrink-0" />
                            <span>£{job.salary_min.toLocaleString()} – £{job.salary_max.toLocaleString()} / yr</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-primary/50 shrink-0" />
                            <span>{job.hours_per_week} hrs / week · {job.employment_type}</span>
                          </div>
                        </div>

                        <div className="mt-auto pt-4 border-t border-border/50">
                          <span className="flex items-center gap-1.5 text-accent text-sm font-semibold group-hover:gap-2.5 transition-all">
                            View Details <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-border shadow-sm">
              <Award className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-medium text-primary mb-2">More jobs arriving soon</h3>
              <p className="text-muted-foreground">Check back for new opportunities.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA SECTION ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-primary py-24">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=2000&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent/10 blur-2xl" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 bg-white/10 text-white border-white/20 font-medium">Ready to Move?</Badge>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Your UK Healthcare Career Awaits
            </h2>
            <p className="text-xl text-white/70 mb-10 leading-relaxed font-light max-w-2xl mx-auto">
              Thousands of international healthcare professionals have made the move. Join them — apply today and let us handle the rest.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/apply">
                <Button size="lg" className="h-14 px-10 text-base font-bold bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-xl shadow-secondary/30">
                  Apply Now — It's Free
                </Button>
              </Link>
              <Link href="/jobs">
                <Button size="lg" variant="outline" className="h-14 px-10 text-base font-semibold border-white/30 text-white hover:bg-white/10">
                  Browse Open Roles
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6">
              <span className="text-white/50 text-sm font-medium">Or reach us on:</span>
              <a href="https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:scale-105 transition-transform shadow-lg">
                <FaWhatsapp className="w-5 h-5" /> WhatsApp
              </a>
              <a href="https://t.me/giantDigitalcenter" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0088cc] text-white text-sm font-semibold hover:scale-105 transition-transform shadow-lg">
                <FaTelegram className="w-5 h-5" /> Telegram
              </a>
              <a href="https://x.com/RobinsonRyath" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:scale-105 transition-transform shadow-lg">
                <FaXTwitter className="w-5 h-5" /> X / Twitter
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
