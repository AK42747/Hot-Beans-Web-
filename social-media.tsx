import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, PoundSterling, Clock, Leaf } from "lucide-react";

export function OpenRoles() {
  const roles = [
    {
      title: "Junior Frontend Developer",
      salary: "£28,000 - £35,000",
      location: "Bristol (Hybrid)",
      type: "Full-time",
      requirements: [
        "Solid grasp of semantic HTML, modern CSS, and vanilla JavaScript",
        "Experience with React or similar component-based frameworks",
        "A desire to learn and grow in a supportive environment"
      ],
      sustainability: "An understanding of how assets (images, fonts, scripts) impact page weight and energy consumption. Willingness to adopt low-carbon coding practices."
    },
    {
      title: "Sustainable Web Developer",
      salary: "£45,000 - £60,000",
      location: "Remote UK",
      type: "Full-time",
      requirements: [
        "3+ years experience building production web applications",
        "Deep knowledge of web performance metrics and optimization techniques",
        "Experience setting up CI/CD pipelines with performance budgets"
      ],
      sustainability: "Familiarity with the Sustainable Web Design framework, green hosting principles, and tools like WebPageTest, Lighthouse, and Website Carbon Calculator."
    },
    {
      title: "Web Performance Engineer",
      salary: "£55,000 - £75,000",
      location: "Bristol / Remote UK",
      type: "Full-time",
      requirements: [
        "Expertise in browser rendering critical paths and network protocols",
        "Strong analytical skills for identifying bottlenecks in complex applications",
        "Ability to mentor junior developers on performance best practices"
      ],
      sustainability: "Passionate about reducing the internet's carbon footprint through aggressive optimization. Experience calculating carbon emissions of digital products."
    }
  ];

  return (
    <section id="roles" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Roles</h2>
            <p className="text-lg text-muted-foreground">
              We're looking for mindful developers who want to build a better, lighter web. If you care about your craft and its impact, we'd love to talk.
            </p>
          </div>
          <Button size="lg" className="rounded-full" asChild>
            <a href="#apply">Apply Spontaneously</a>
          </Button>
        </div>

        <div className="space-y-6">
          {roles.map((role, i) => (
            <div key={i} className="bg-card border rounded-2xl p-6 md:p-8 transition-shadow hover:shadow-md">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">{role.title}</h3>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
                      <PoundSterling className="w-4 h-4" /> {role.salary}
                    </Badge>
                    <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
                      <MapPin className="w-4 h-4" /> {role.location}
                    </Badge>
                    <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
                      <Clock className="w-4 h-4" /> {role.type}
                    </Badge>
                  </div>
                </div>
                <Button asChild className="shrink-0 rounded-full px-8">
                  <a href="#apply">Apply for this role</a>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t">
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Requirements</h4>
                  <ul className="space-y-2 list-disc list-inside text-muted-foreground text-sm">
                    {role.requirements.map((req, j) => (
                      <li key={j}>{req}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-primary/5 rounded-xl p-5 border border-primary/20">
                  <h4 className="font-semibold mb-2 text-primary flex items-center gap-2">
                    <Leaf className="w-4 h-4" />
                    Sustainable Web Knowledge
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {role.sustainability}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
