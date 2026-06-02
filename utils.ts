import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    reviewer: "Peer Reviewer 1",
    context: "Design critique — layout & navigation",
    quote:
      "This is a good layout. The buttons are visible and the navigation is easy to follow because the colours are calm, which conveys professionalism. The whitespace is neatly done — everything is evenly placed, helping the visitor navigate without trouble.",
    highlights: ["Clear navigation", "Professional palette", "Well-balanced whitespace"],
  },
  {
    reviewer: "Peer Reviewer 2",
    context: "Design critique — brand & content",
    quote:
      "What really stands out is how clearly and confidently the site communicates its purpose from the very first moment. The bold headline paired with the nature-inspired colour palette reinforces the sustainability message without feeling forced. The stats section backs up the brand's claims with tangible proof, which builds trust quickly. Navigation is simple and intuitive, and the calls-to-action are visible without being pushy. Overall it feels like a thoughtful, well-crafted experience that aligns design, content, and values in a cohesive way.",
    highlights: ["Immediate clarity of purpose", "Trust-building stats", "Authentic trainee profiles"],
  },
];

export function PeerReviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-background"
      aria-labelledby="peer-reviews-heading"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-4">
            Design Review
          </span>
          <h2
            id="peer-reviews-heading"
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            What Our Reviewers Said
          </h2>
          <p className="text-muted-foreground text-lg">
            Before launching, we ran our design through a structured peer critique. Here's what two independent reviewers found.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`bg-card border rounded-2xl p-8 flex flex-col gap-6 transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: visible ? `${i * 150}ms` : "0ms" }}
            >
              <div className="flex items-start gap-1">
                {[...Array(5)].map((_, s) => (
                  <svg
                    key={s}
                    className="w-4 h-4 text-primary fill-current"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-foreground text-sm leading-relaxed italic border-l-2 border-primary pl-4">
                "{review.quote}"
              </blockquote>

              <div className="flex flex-wrap gap-2">
                {review.highlights.map((h, j) => (
                  <span
                    key={j}
                    className="text-xs font-medium bg-primary/10 text-primary rounded-full px-3 py-1"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-border/50">
                <p className="font-semibold text-sm">{review.reviewer}</p>
                <p className="text-xs text-muted-foreground">{review.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
