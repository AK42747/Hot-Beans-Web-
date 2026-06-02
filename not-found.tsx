import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Renewable Hosting", value: "100%", description: "All our projects are hosted on green servers" },
  { label: "Avg Page Weight", value: "< 500KB", description: "We keep it lean for faster load times" },
  { label: "Carbon Per Visit", value: "0.15g", description: "Significantly below the global average" },
  { label: "Trainees Placed", value: "42", description: "Successfully launched careers since 2018" },
];

function StatItem({ stat, index, visible }: { stat: typeof stats[0]; index: number; visible: boolean }) {
  return (
    <div
      className={`flex flex-col items-center text-center px-4 transition-all duration-700`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transitionDelay: visible ? `${index * 120}ms` : "0ms",
      }}
    >
      <span className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</span>
      <span className="font-medium text-foreground mb-1">{stat.label}</span>
      <span className="text-xs text-muted-foreground">{stat.description}</span>
    </div>
  );
}

export function Stats() {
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
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-12 bg-card border-y">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
