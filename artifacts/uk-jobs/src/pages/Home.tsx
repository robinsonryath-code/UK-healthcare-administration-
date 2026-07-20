import { Link } from "wouter";
import { ArrowRight, Plane, ShieldCheck, Heart, MapPin, PoundSterling, Clock, Award, Stethoscope, Brain, FileText, Users, FlaskConical, Activity, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useListJobs, getListJobsQueryKey } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FaWhatsapp, FaTelegram } from "react-icons/fa";

const CATEGORIES = [
  {
    name: "Doctors & GPs",
    description: "Salaried GPs, consultants, specialty doctors and registrars.",
    icon: Stethoscope,
    color: "bg-blue-50 text-blue-700",
  },
  {
    name: "Nursing & Midwifery",
    description: "Staff nurses, A&E nurses, registered nurses, and midwives.",
    icon: Heart,
    color: "bg-rose-50 text-rose-700",
  },
  {
    name: "Allied Health Professionals",
    description: "Physiotherapists, occupational therapists, radiographers, and dietitians.",
    icon: Activity,
    color: "bg-green-50 text-green-700",
  },
  {
    name: "Healthcare Scientists",
    description: "Clinical laboratory scientists, biomedical scientists, and pharmacists.",
    icon: FlaskConical,
    color: "bg-purple-50 text-purple-700",
  },
  {
    name: "Mental Health Specialists",
    description: "Consultant psychiatrists, RMNs, CAMHS clinicians, and psychologists.",
    icon: Brain,
    color: "bg-amber-50 text-amber-700",
  },
  {
    name: "Administrative & Clerical",
    description: "Medical education assistants, safeguarding specialists, and hospital admin.",
    icon: FileText,
    color: "bg-slate-50 text-slate-700",
  },
  {
    name: "Social Care Roles",
    description: "Social workers, health and social care assistants, and community support.",
    icon: Users,
    color: "bg-teal-50 text-teal-700",
  },
  {
    name: "Healthcare Assistant",
    description: "Care home assistants, support workers, and personal care roles.",
    icon: UserCog,
    color: "bg-indigo-50 text-indigo-700",
  },
];

export default function Home() {
  const { data: jobs, isLoading } = useListJobs({
    query: { queryKey: getListJobsQueryKey() }
  });

  const featuredJobs = jobs?.slice(0, 3) || [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full bg-primary pt-24 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[80%] rounded-full bg-secondary blur-3xl mix-blend-screen" />
          <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[60%] rounded-full bg-accent blur-3xl mix-blend-screen" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm mb-4 animate-in slide-in-from-bottom-4 duration-700 fade-in-0">
              <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
              Tier 2 Visa Sponsorship Available
            </div>

            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight animate-in slide-in-from-bottom-6 duration-700 fade-in-0 delay-150 fill-mode-both">
              We Are Hiring Healthcare Workers in the <span className="text-secondary">United Kingdom</span>
            </h1>

            <p className="text-xl md:text-2xl text-primary-foreground/80 font-light max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-700 fade-in-0 delay-300 fill-mode-both">
              Join reputable UK care homes and NHS facilities. Full-time employment, competitive salaries, and complete relocation support for international candidates.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 animate-in slide-in-from-bottom-10 duration-700 fade-in-0 delay-500 fill-mode-both">
              <Link href="/jobs">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-accent-foreground">
                  View Available Jobs
                </Button>
              </Link>
              <Link href="/apply">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-primary">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="w-full bg-secondary py-8 relative z-20 shadow-xl shadow-black/5 -mt-8 mx-auto max-w-6xl rounded-xl hidden md:block">
        <div className="grid grid-cols-4 gap-4 divide-x divide-secondary-foreground/20 text-center">
          <div className="px-4">
            <div className="text-3xl font-serif font-bold text-secondary-foreground mb-1">£26k–£120k</div>
            <div className="text-sm font-medium text-secondary-foreground/80">Competitive Salaries</div>
          </div>
          <div className="px-4">
            <div className="text-3xl font-serif font-bold text-secondary-foreground mb-1">8</div>
            <div className="text-sm font-medium text-secondary-foreground/80">Job Categories</div>
          </div>
          <div className="px-4">
            <div className="text-3xl font-serif font-bold text-secondary-foreground mb-1">Full-Time</div>
            <div className="text-sm font-medium text-secondary-foreground/80">Permanent Contracts</div>
          </div>
          <div className="px-4">
            <div className="text-3xl font-serif font-bold text-secondary-foreground mb-1">100%</div>
            <div className="text-sm font-medium text-secondary-foreground/80">Visa Sponsorship</div>
          </div>
        </div>
      </div>

      {/* Mobile Stats */}
      <div className="w-full bg-secondary py-6 px-4 md:hidden">
        <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-center">
          <div>
            <div className="text-2xl font-serif font-bold text-secondary-foreground">£26k–£120k</div>
            <div className="text-xs font-medium text-secondary-foreground/80">Salary Range</div>
          </div>
          <div>
            <div className="text-2xl font-serif font-bold text-secondary-foreground">8</div>
            <div className="text-xs font-medium text-secondary-foreground/80">Categories</div>
          </div>
          <div>
            <div className="text-2xl font-serif font-bold text-secondary-foreground">Full-Time</div>
            <div className="text-xs font-medium text-secondary-foreground/80">Contracts</div>
          </div>
          <div>
            <div className="text-2xl font-serif font-bold text-secondary-foreground">Tier 2</div>
            <div className="text-xs font-medium text-secondary-foreground/80">Visa Sponsored</div>
          </div>
        </div>
      </div>

      {/* Job Categories */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4 bg-blue-50 text-primary border-none font-medium">Browse by Specialty</Badge>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Main Job Categories</h2>
            <p className="text-lg text-muted-foreground">
              We recruit across all major healthcare disciplines. Whether you are a doctor, nurse, allied health professional, or support worker, we have opportunities waiting for you in the UK.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link href={`/jobs?category=${encodeURIComponent(cat.name)}`} key={cat.name}>
                  <Card className="h-full border border-border/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer group bg-white">
                    <CardContent className="p-6 flex flex-col gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-primary text-lg mb-1 group-hover:text-accent transition-colors leading-snug">
                          {cat.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
                      </div>
                      <div className="flex items-center gap-1 text-accent text-sm font-medium mt-auto pt-2">
                        View Jobs <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gray-50 border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Why Work With Us in the UK?</h2>
            <p className="text-lg text-muted-foreground">
              We provide a seamless transition for international healthcare workers. From the initial interview to your first day in the UK, we are with you every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-8 px-8 pb-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-primary flex items-center justify-center mb-6">
                  <Plane className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-3">Relocation Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We sponsor Tier 2 Skilled Worker Visas and assist with relocation logistics, making your move to the UK as smooth as possible.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-8 px-8 pb-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 text-secondary flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-3">Reputable Employers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We partner only with verified, high-quality NHS trusts and private healthcare facilities that provide safe, supportive environments.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-8 px-8 pb-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-red-50 text-accent flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-3">Rewarding Careers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Make a real difference in people's lives while enjoying competitive salaries and genuine career progression across the NHS and private sector.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-4">Current Opportunities</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Explore our latest open positions across all healthcare disciplines in the United Kingdom.
              </p>
            </div>
            <Link href="/jobs">
              <Button variant="outline" className="group">
                View All Positions
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <Card key={i} className="h-80 bg-white border-none shadow-sm animate-pulse">
                  <CardContent className="h-full bg-gray-100 rounded-xl" />
                </Card>
              ))}
            </div>
          ) : featuredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredJobs.map(job => (
                <Card key={job.id} className="bg-white border-none shadow-md hover:shadow-lg transition-all flex flex-col group h-full">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4 gap-2 flex-wrap">
                      <Badge variant="secondary" className="bg-blue-50 text-primary hover:bg-blue-100 border-none font-medium">
                        {job.category}
                      </Badge>
                      {job.visa_sponsorship && (
                        <Badge variant="outline" className="border-secondary text-secondary-foreground bg-secondary/10">
                          Visa Sponsored
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-primary mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                      {job.title}
                    </h3>

                    <div className="space-y-3 mt-4 text-muted-foreground flex-1">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary/60" />
                        <span className="text-sm font-medium">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PoundSterling className="w-4 h-4 text-primary/60" />
                        <span className="text-sm">£{job.salary_min.toLocaleString()} - £{job.salary_max.toLocaleString()} / year</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary/60" />
                        <span className="text-sm">{job.hours_per_week} hours / week</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 mt-auto border-t border-gray-100 bg-gray-50/50">
                    <Link href={`/jobs/${job.id}`} className="w-full mt-4">
                      <Button className="w-full bg-primary hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm">
              <Award className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-primary mb-2">More jobs arriving soon</h3>
              <p className="text-muted-foreground">Check back later for new opportunities.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">Ready to Start Your UK Healthcare Career?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed font-light">
              Do not miss this opportunity to relocate to the United Kingdom. Apply today, and our recruitment team will guide you through the process.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/apply">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-accent-foreground border-none">
                  Apply Now
                </Button>
              </Link>

              <div className="flex items-center gap-4 sm:ml-4">
                <span className="text-white/80 text-sm font-medium">Or reach us on:</span>
                <a href="https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                  <FaWhatsapp className="w-6 h-6" />
                </a>
                <a href="https://t.me/giantDigitalcenter" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#0088cc] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                  <FaTelegram className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
