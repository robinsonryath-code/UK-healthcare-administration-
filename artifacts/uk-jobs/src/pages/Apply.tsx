import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { ShieldCheck, MapPin, CheckCircle2, Mail, Copy, ExternalLink } from "lucide-react";
import { FaWhatsapp, FaTelegram } from "react-icons/fa6";
import { useState } from "react";

const CV_EMAIL = "ukagencyrecruitmentcvs@gmail.com";

function EmailCopyButton() {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(CV_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded hover:bg-primary/5"
    >
      <Copy className="w-3.5 h-3.5" />
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function Apply() {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-8">

        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Start Your Application</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Take the first step towards your new career in the United Kingdom. Fill out the form below or send your CV directly by email — our recruitment team will be in touch within 48 hours.
          </p>
        </div>

        {/* ── SEND CV BY EMAIL ──────────────────────────────── */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-primary rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xl shadow-primary/20">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-serif text-xl font-bold text-white mb-1">Send Your CV Directly</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Attach your CV, certificates, and a short cover note. We accept PDF and Word documents.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-3 shrink-0">
              <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-3">
                <span className="text-white font-semibold text-sm">{CV_EMAIL}</span>
                <EmailCopyButton />
              </div>
              <a
                href={`mailto:${CV_EMAIL}?subject=CV Submission – Healthcare Role Application&body=Dear UK Agency Recruitment Team,%0D%0A%0D%0APlease find my CV attached for consideration.%0D%0A%0D%0AKind regards,`}
                className="flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground text-sm font-bold px-5 py-2.5 rounded-xl transition-all hover:scale-105 shadow-md shadow-secondary/30 w-full justify-center md:w-auto"
              >
                <Mail className="w-4 h-4" />
                Open Email App
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Or reach us on messaging apps */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-muted-foreground">
            <span>Or send your CV via:</span>
            <div className="flex gap-3">
              <a href="https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white font-semibold text-xs hover:scale-105 transition-transform shadow-sm">
                <FaWhatsapp className="w-4 h-4" /> WhatsApp
              </a>
              <a href="https://t.me/giantDigitalcenter" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0088cc] text-white font-semibold text-xs hover:scale-105 transition-transform shadow-sm">
                <FaTelegram className="w-4 h-4" /> Telegram
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-3xl mx-auto flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm text-muted-foreground font-medium px-2">Or fill in the online form</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Trust indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="bg-blue-50 p-2 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary">Secure Process</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="bg-amber-50 p-2 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-secondary-foreground" />
              </div>
              <span className="text-sm font-medium text-primary">Verified Employers</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="bg-red-50 p-2 rounded-lg">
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
