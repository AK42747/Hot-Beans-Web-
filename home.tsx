import trainee1 from "@/assets/images/trainee-1.png";
import trainee2 from "@/assets/images/trainee-2.png";
import trainee3 from "@/assets/images/trainee-3.png";
import trainee4 from "@/assets/images/trainee-4.png";
import { useEffect, useRef, useState } from "react";

const trainees = [
  {
    name: "Priya Sharma",
    role: "Frontend Trainee",
    image: trainee1,
    bio: "Joined after a bootcamp, focusing on accessible UI components.",
    contribution: "Rebuilt our image pipeline to cut payload by 62%.",
    quote: "Learning to code is great, but learning to code responsibly gives the work real meaning.",
  },
  {
    name: "Marcus Johnson",
    role: "Full-Stack Trainee",
    image: trainee2,
    bio: "Self-taught developer with a background in environmental science.",
    contribution: "Introduced a carbon budget check for every PR.",
    quote: "The intersection of web performance and climate action is where I want to spend my career.",
  },
  {
    name: "Jamie Chen",
    role: "Performance Engineer Trainee",
    image: trainee3,
    bio: "Obsessed with Lighthouse scores and critical rendering paths.",
    contribution: "Optimized our font loading strategy, saving 120KB per page.",
    quote: "Every kilobyte matters. Stripping away the excess is the most satisfying part of the job.",
  },
  {
    name: "Sarah Jenkins",
    role: "UI/UX Trainee",
    image: trainee4,
    bio: "Transitioned from graphic design to focus on low-carbon interfaces.",
    contribution: "Championed our dark-mode-first design system.",
    quote: "Design isn't just how it looks — it's how much energy it consumes. We can design for the planet.",
  },
];

export function Trainees() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="trainees" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div
          className="text-center max-w-3xl mx-auto mb-16 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Trainees</h2>
          <p className="text-lg text-muted-foreground">
            We don't just hire experienced developers; we grow them. Here are some of the people currently shaping the future of Hot Beans Web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainees.map((trainee, i) => (
            <div
              key={i}
              className="group flex flex-col transition-all duration-700"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transitionDelay: visible ? `${i * 120}ms` : "0ms",
              }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[3/4]">
                <img
                  src={trainee.image}
                  alt={`Portrait of ${trainee.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={300}
                  height={400}
                />
              </div>

              <h3 className="text-xl font-semibold">{trainee.name}</h3>
              <p className="text-primary font-medium mb-2">{trainee.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{trainee.bio}</p>

              {/* Quote — always visible */}
              <blockquote className="border-l-2 border-primary pl-3 mb-4 italic text-sm text-muted-foreground leading-relaxed">
                "{trainee.quote}"
              </blockquote>

              <div className="mt-auto bg-background rounded-lg p-4 border text-sm">
                <span className="font-semibold block mb-1">Green Impact:</span>
                <span className="text-muted-foreground">{trainee.contribution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
