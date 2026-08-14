import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { services } from "../data/experience";
import { Globe, Code, Palette, Database, Brain, Settings } from "lucide-react";

const iconMap = {
  Globe,
  Code,
  Palette,
  Database,
  Brain,
  Settings,
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.1 });

  return (
    <section id="services" className="section-padding relative" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Professional services tailored to bring your ideas to life with
            modern technology and best practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Code;
            return (
              <div
                key={service.id}
                className="glass rounded-2xl p-6 glass-hover transition-all duration-300 group fade-in"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="p-3 rounded-xl bg-accent/10 text-accent w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
