import { Droplet, Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-chrome/15 py-16">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Droplet className="w-8 h-8 text-brand-amber" strokeWidth={1.5} />
              <span className="font-display text-2xl tracking-wider">SDD</span>
            </div>
            <p className="text-steel text-sm leading-relaxed">
              Precision with personality. Mobile detailing for those who demand more than a wash.
            </p>
          </div>

          <div>
            <h3 className="text-ivory font-medium mb-4 tracking-wide">QUICK LINKS</h3>
            <div className="space-y-2">
              <a href="#services" className="block text-steel text-sm hover:text-brand-amber transition-colors">Services</a>
              <a href="#process" className="block text-steel text-sm hover:text-brand-amber transition-colors">Process</a>
              <a href="#work" className="block text-steel text-sm hover:text-brand-amber transition-colors">Work</a>
              <a href="#coverage" className="block text-steel text-sm hover:text-brand-amber transition-colors">Coverage</a>
              <a href="#faq" className="block text-steel text-sm hover:text-brand-amber transition-colors">FAQ</a>
            </div>
          </div>

          <div>
            <h3 className="text-ivory font-medium mb-4 tracking-wide">CONNECT</h3>
            <div className="space-y-3">
              <a href="tel:505-555-0100" className="flex items-center gap-3 text-steel text-sm hover:text-brand-amber transition-colors">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                <span>(505) 555-0100</span>
              </a>
              <a href="mailto:david@scrubadudetailing.com" className="flex items-center gap-3 text-steel text-sm hover:text-brand-amber transition-colors">
                <Mail className="w-4 h-4" strokeWidth={1.5} />
                <span>david@scrubadudetailing.com</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-steel text-sm hover:text-brand-amber transition-colors">
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
                <span>@scrubadubdetailing</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-chrome/15 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-steel text-xs">© 2024 Scrub-A-Dub Detailing. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-steel text-xs hover:text-brand-amber transition-colors">Privacy Policy</a>
            <a href="#" className="text-steel text-xs hover:text-brand-amber transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
