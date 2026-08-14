import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { developmentProcess } from "../data/experience";

export default function DevelopmentProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.1 });

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4">
            Approach
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How I <span className="gradient-text">Work</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            A structured approach to delivering high-quality software solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {developmentProcess.map((item, index) => (
            <div
              key={item.step}
              className="glass rounded-2xl p-6 glass-hover transition-all duration-300 relative overflow-hidden fade-in"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl font-bold text-accent/10 absolute top-4 right-6">
                {item.step}
              </div>
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4 font-mono text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
