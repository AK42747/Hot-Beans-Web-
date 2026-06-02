import heroImg from "@/assets/images/hero.png";
import officeImg from "@/assets/images/office.png";
import { CheckCircle2 } from "lucide-react";

export function CompanyProfile() {
  const practices = [
    "Green hosting on Krystal/GreenGeeks",
    "System fonts & character subsetting",
    "Aggressive image & asset optimisation",
    "Low-carbon, dark-mode-first design",
    "Carbon budget limits on every PR",
    "Offsetting all studio energy & team travel"
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Small things, grown patiently.</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2014, Hot Beans Web began as a reaction against the bloated, disposable nature of the modern internet. We're a team of ~25 developers, designers, and strategists based in Bristol, UK.
              </p>
              <p>
                We think of code like a craft coffee roastery thinks of beans. We believe in taking the time to do things right — stripping away the unnecessary, optimizing for performance, and respecting the energy required to deliver bytes across the globe.
              </p>
              <p>
                We are currently pending B Corp certification, and we're committed to training the next generation of web developers who share our ethos. A beautiful web shouldn't cost the Earth.
              </p>
            </div>
            
            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Our Sustainable Practices</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {practices.map((practice, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{practice}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img 
                src={officeImg} 
                alt="Close up of plants and laptop in our studio" 
                className="rounded-2xl object-cover w-full h-64 shadow-lg"
                loading="lazy"
                width={400}
                height={300}
              />
              <div className="bg-card p-6 rounded-2xl border shadow-sm">
                <h4 className="font-semibold mb-2"> Bristol HQ</h4>
                <p className="text-sm text-muted-foreground">Our sunlit studio is powered by 100% renewable energy and surrounded by way too many plants.</p>
              </div>
            </div>
            <div className="space-y-4">
              <img 
                src={heroImg} 
                alt="Our warm sunlit craft coding studio" 
                className="rounded-2xl object-cover w-full h-80 shadow-lg"
                loading="lazy"
                width={400}
                height={500}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
