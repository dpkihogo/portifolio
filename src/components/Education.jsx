import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { education } from "../data/experience";
import { GraduationCap, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.1 });

  return (
    <section id="education" className="section-padding relative" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4">
            Education
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My educational journey and academic achievements.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className="glass rounded-2xl p-6 md:p-8 glass-hover transition-all duration-300 fade-in"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                  <GraduationCap size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1">{edu.degree}</h3>
                  <p className="text-accent font-medium mb-2">
                    {edu.institution}
                  </p>
                  <span className="inline-block px-3 py-1 text-xs font-medium text-text-muted bg-dark-surface-2 rounded-full mb-4">
                    {edu.period}
                  </span>
                  <p className="text-text-secondary leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Previous Education Placeholder */}
          <div
            className="glass rounded-2xl p-6 md:p-8 border-dashed border-2 border-dark-border/30 fade-in"
            style={{ transitionDelay: "200ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-dark-surface-2 text-text-muted shrink-0">
                <BookOpen size={28} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-muted mb-1">
                  Previous Education
                </h3>
                <p className="text-sm text-text-muted">
                  Other academic qualifications and certificates will be added
                  as soon as possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
