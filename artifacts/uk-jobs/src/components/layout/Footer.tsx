import { Link } from "wouter";
import { FaWhatsapp, FaTelegram, FaInstagram, FaFacebook } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 inline-block">
              <div className="w-10 h-10 rounded bg-white text-primary flex items-center justify-center font-serif text-xl font-bold">
                UK
              </div>
              <span className="font-serif font-semibold text-2xl tracking-tight text-white">
                Agency Recruitment
              </span>
            </Link>
            <p className="text-primary-foreground/80 max-w-sm leading-relaxed">
              Guiding international healthcare professionals to fulfilling careers in the United Kingdom. We handle the placement, the visa sponsorship, and the transition.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://whatsapp.com/channel/0029VbDtECoDTkK6vZO1an2l" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors" aria-label="WhatsApp">
                <FaWhatsapp className="w-5 h-5" />
              </a>
              <a href="https://t.me/giantDigitalcenter" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors" aria-label="Telegram">
                <FaTelegram className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/robinsonryath?igsh=ZmVsM295OW9udjgz" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/photo.php?fbid=122100608984880994&set=a.122100609008880994&type=3&mibextid=rS40aB7S9Ucbxw6v" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors" aria-label="Facebook">
                <FaFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li>
                <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-secondary transition-colors">Available Jobs</Link>
              </li>
              <li>
                <Link href="/apply" className="hover:text-secondary transition-colors">Apply Now</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Contact Us</h4>
            <address className="not-italic space-y-4 text-primary-foreground/80">
              <p>London, United Kingdom</p>
              <p>
                <a href="mailto:hello@ukagencyrecruitment.com" className="hover:text-secondary transition-colors">
                  hello@ukagencyrecruitment.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>&copy; {currentYear} UK Agency Recruitment. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
