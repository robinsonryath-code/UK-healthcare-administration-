import { Link } from "wouter";
import { FaWhatsapp, FaTelegram, FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";
import { MapPin, Mail, ExternalLink } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Available Jobs" },
    { href: "/gallery", label: "Company Gallery" },
    { href: "/apply", label: "Apply Now" },
  ];

  const categories = [
    "Doctors & GPs",
    "Nursing & Midwifery",
    "Allied Health Professionals",
    "Healthcare Scientists",
    "Mental Health Specialists",
    "Healthcare Assistant",
  ];

  const socials = [
    { href: "https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l", icon: FaWhatsapp, label: "WhatsApp", color: "hover:bg-[#25D366]" },
    { href: "https://t.me/giantDigitalcenter", icon: FaTelegram, label: "Telegram", color: "hover:bg-[#0088cc]" },
    { href: "https://www.instagram.com/robinsonryath?igsh=ZmVsM295OW9udjgz", icon: FaInstagram, label: "Instagram", color: "hover:bg-[#E1306C]" },
    { href: "https://www.facebook.com/photo.php?fbid=122100608984880994&set=a.122100609008880994&type=3&mibextid=rS40aB7S9Ucbxw6v", icon: FaFacebook, label: "Facebook", color: "hover:bg-[#1877F2]" },
    { href: "https://x.com/RobinsonRyath", icon: FaXTwitter, label: "X / Twitter", color: "hover:bg-black" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      {/* Gold accent top bar */}
      <div className="h-1 w-full bg-gradient-to-r from-secondary via-secondary/60 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-white text-primary flex items-center justify-center font-serif text-lg font-bold shadow-md">
                UK
              </div>
              <div>
                <div className="font-serif font-bold text-lg text-white leading-tight">Agency Recruitment</div>
                <div className="text-[10px] tracking-widest uppercase text-white/40 font-medium">UK Healthcare</div>
              </div>
            </Link>
            <p className="text-white/65 text-sm leading-relaxed">
              Connecting international healthcare professionals with NHS trusts and private facilities across the United Kingdom.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ href, icon: Icon, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center ${color} text-white transition-all hover:scale-110 hover:shadow-lg`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/60 hover:text-secondary transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-secondary transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Job categories */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-6 text-white">Job Categories</h4>
            <ul className="space-y-3">
              {categories.map(cat => (
                <li key={cat}>
                  <Link
                    href={`/jobs?category=${encodeURIComponent(cat)}`}
                    className="text-sm text-white/60 hover:text-secondary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-secondary transition-colors" />
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-6 text-white">Contact Us</h4>
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                <span>London, United Kingdom</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                <div>
                  <a href="mailto:ukagencyrecruitmentcvs@gmail.com" className="hover:text-secondary transition-colors break-all block">
                    ukagencyrecruitmentcvs@gmail.com
                  </a>
                  <span className="text-white/35 text-xs">Send your CV here</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <FaWhatsapp className="w-4 h-4 mt-0.5 text-[#25D366] shrink-0" />
                <a href="https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors flex items-center gap-1">
                  WhatsApp Channel <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {currentYear} UK Agency Recruitment Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white/70 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white/70 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white/70 cursor-pointer transition-colors">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
