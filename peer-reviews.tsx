import { Leaf, ArrowUpRight, Github, Twitter, Linkedin, Instagram, Youtube, Facebook } from "lucide-react";

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook,  label: "Facebook",  href: "#" },
  { icon: Twitter,   label: "X / Twitter", href: "#" },
  { icon: Linkedin,  label: "LinkedIn",  href: "#" },
  { icon: Youtube,   label: "YouTube",   href: "#" },
  { icon: Github,    label: "GitHub",    href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t mt-20">

      {/* ── Social media band ── */}
      <div className="bg-primary/5 border-b">
        <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm font-semibold text-foreground tracking-wide">Follow us</p>
          <div className="flex items-center gap-5">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background hover:bg-primary hover:border-primary transition-all duration-200"
              >
                <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg tracking-tight">Hot Beans Web</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm mb-6 leading-relaxed">
              An independent web development studio based in Bristol, UK. We craft beautiful, efficient digital experiences with a deep commitment to sustainable practices.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Studio</h3>
            <ul className="space-y-3">
              <li><a href="#about"     className="text-sm text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#trainees"  className="text-sm text-muted-foreground hover:text-foreground transition-colors">Our Trainees</a></li>
              <li><a href="#roles"     className="text-sm text-muted-foreground hover:text-foreground transition-colors">Careers</a></li>
              <li><a href="#resources" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Learning Resources</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">Studio 4, The Old Brewery<br />Bristol, BS3 1XX<br />United Kingdom</li>
              <li>
                <a href="mailto:hello@hotbeansweb.co.uk" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                  hello@hotbeansweb.co.uk <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Hot Beans Web Ltd. All rights reserved.
          </p>
          <div className="bg-secondary/50 rounded-full px-4 py-1.5 text-xs text-secondary-foreground font-medium border border-border/50 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Estimated page carbon: ~0.12g CO2 per visit. Hosted on 100% renewable energy.
          </div>
        </div>
      </div>
    </footer>
  );
}
