import { useRoute, Link } from "wouter";
import { useListJobs, getListJobsQueryKey } from "@workspace/api-client-react";
import { ArrowLeft, MapPin, PoundSterling, Clock, CheckCircle2, Building, ShieldCheck, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import NotFound from "@/pages/not-found";

export default function JobDetail() {
  const [, params] = useRoute("/jobs/:id");
  const jobId = params?.id ? parseInt(params.id, 10) : 0;

  const { data: jobs, isLoading } = useListJobs({
    query: { queryKey: getListJobsQueryKey() }
  });

  const job = jobs?.find(j => j.id === jobId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!job && !isLoading) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Back button bar */}
      <div className="bg-white border-b sticky top-20 z-40">
        <div className="container mx-auto px-4 md:px-8 py-4">
          <Link href="/jobs">
            <Button variant="ghost" className="text-muted-foreground hover:text-primary pl-0 -ml-4 gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to all jobs
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Main Job Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Header Card */}
            <div className="bg-white rounded-xl shadow-sm border-none overflow-hidden">
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge variant="secondary" className="bg-blue-50 text-primary font-medium px-3 py-1">
                    {job?.employment_type}
                  </Badge>
                  {job?.visa_sponsorship && (
                    <Badge variant="outline" className="border-secondary text-secondary-foreground bg-secondary/10 px-3 py-1">
                      Tier 2 Visa Sponsored
                    </Badge>
                  )}
                </div>
                
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
                  {job?.title}
                </h1>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary/60" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Location</div>
                      <div className="font-semibold text-primary">{job?.location}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                      <PoundSterling className="w-5 h-5 text-primary/60" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Salary</div>
                      <div className="font-semibold text-primary">£{job?.salary_min.toLocaleString()} - £{job?.salary_max.toLocaleString()}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary/60" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Hours</div>
                      <div className="font-semibold text-primary">{job?.hours_per_week} hrs/week</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description Card */}
            <div className="bg-white rounded-xl shadow-sm border-none p-8 md:p-10 space-y-10">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="w-6 h-6 text-secondary" />
                  <h2 className="font-serif text-2xl font-bold text-primary">Role Overview</h2>
                </div>
                <div className="prose prose-gray max-w-none text-muted-foreground leading-relaxed">
                  <p className="whitespace-pre-line text-base">{job?.description}</p>
                </div>
              </section>

              <div className="h-px w-full bg-gray-100" />

              <section>
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                  <h2 className="font-serif text-2xl font-bold text-primary">Requirements</h2>
                </div>
                <ul className="space-y-4">
                  {job?.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-muted-foreground leading-relaxed text-base">{req}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="h-px w-full bg-gray-100" />
              
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Building className="w-6 h-6 text-secondary" />
                  <h2 className="font-serif text-2xl font-bold text-primary">About Our Placements</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <ShieldCheck className="w-6 h-6 text-primary mb-2" />
                    <h3 className="font-semibold text-primary mb-1">Reputable Care Homes</h3>
                    <p className="text-sm text-muted-foreground">We partner strictly with CQC-regulated facilities across the UK.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <MapPin className="w-6 h-6 text-primary mb-2" />
                    <h3 className="font-semibold text-primary mb-1">Relocation Support</h3>
                    <p className="text-sm text-muted-foreground">Assistance with finding accommodation and settling into your new community.</p>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar Form */}
          <div className="lg:col-span-1" id="apply-section">
            <div className="sticky top-28">
              <ApplicationForm preselectedJobId={job?.id} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
