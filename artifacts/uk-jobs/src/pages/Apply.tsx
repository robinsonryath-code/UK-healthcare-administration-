import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { ShieldCheck, MapPin, CheckCircle2 } from "lucide-react";

export default function Apply() {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Start Your Application</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Take the first step towards your new career in the United Kingdom. Fill out the form below, and our recruitment team will review your qualifications for Tier 2 Visa sponsorship.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Trust indicators above form */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-50 p-2 rounded-md">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary">Secure Process</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-amber-50 p-2 rounded-md">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-sm font-medium text-primary">Verified Employers</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-red-50 p-2 rounded-md">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-medium text-primary">Full Relocation</span>
            </div>
          </div>

          <ApplicationForm />
        </div>

      </div>
    </div>
  );
}
