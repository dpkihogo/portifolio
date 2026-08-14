import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { skillCategories } from "../data/skills";
import {
  Layout,
  Server,
  Database,
  Smartphone,
  Wrench,
  Brain,
} from "lucide-react";

const iconMap = {
  Layout,
  Server,
  Database,
  Smartphone,
  Wrench,
  Brain,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.1 });

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4">
            Technical Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technologies I <span className="gradient-text">work with</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to build modern, scalable
            applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Layout;
            return (
              <div
                key={category.id}
                className="glass rounded-2xl p-6 glass-hover transition-all duration-300 fade-in"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium text-text-secondary bg-dark-surface-2 rounded-lg border border-dark-border/50 hover:border-accent/30 hover:text-accent transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
