import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Courses() {
  const courses = [
    {
      provider: "Sustainable Web Design",
      title: "The Sustainable Web Design Framework",
      level: "Beginner",
      description: "Learn the core principles of designing digital products that put people and planet first.",
      url: "https://sustainablewebdesign.org/"
    },
    {
      provider: "W3C",
      title: "Web Sustainability Guidelines (WSG)",
      level: "Advanced",
      description: "Official draft guidelines for creating sustainable digital products and services.",
      url: "https://w3c.github.io/sustyweb/"
    },
    {
      provider: "Wholegrain Digital",
      title: "Curbside Guide to Digital Sustainability",
      level: "Beginner",
      description: "A fantastic starting point for understanding the environmental impact of the internet.",
      url: "https://www.wholegraindigital.com/digital-sustainability/"
    },
    {
      provider: "ClimateAction.tech",
      title: "Branch Magazine",
      level: "Intermediate",
      description: "An online magazine written by and for people dreaming of a sustainable internet.",
      url: "https://branch.climateaction.tech/"
    },
    {
      provider: "MDN Web Docs",
      title: "Web Performance Fundamentals",
      level: "Intermediate",
      description: "Essential reading on critical rendering path, lazy loading, and asset optimization.",
      url: "https://developer.mozilla.org/en-US/docs/Web/Performance"
    },
    {
      provider: "Green Web Foundation",
      title: "Green Hosting Directory",
      level: "Beginner",
      description: "Find hosting providers that use green energy to power their data centers.",
      url: "https://www.thegreenwebfoundation.org/directory/"
    }
  ];

  return (
    <section id="resources" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Learning Resources</h2>
          <p className="text-lg text-muted-foreground">
            Whether you apply or not, we encourage every developer to learn about sustainable web practices. Here are some of our favorite resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <a 
              key={i}
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-card border rounded-2xl p-6 transition-all hover:shadow-md hover:border-primary/50 relative"
            >
              <div className="absolute top-6 right-6 text-muted-foreground group-hover:text-primary transition-colors">
                <ExternalLink className="w-5 h-5" />
              </div>
              <Badge variant="outline" className="mb-4 text-xs font-normal">
                {course.level}
              </Badge>
              <p className="text-sm text-primary font-medium mb-2">{course.provider}</p>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors pr-6">
                {course.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {course.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
