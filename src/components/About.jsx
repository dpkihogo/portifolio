import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { aboutStats } from "../data/skills";
import profileImg from "../assets/davidphoto.png";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.2 });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image Placeholder */}
          <div className="fade-in">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="aspect-square rounded-2xl glass glass-hover overflow-hidden">
                <img
                  src={profileImg}
                  alt="David Kihogo professional profile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-accent/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-secondary-accent/20 rounded-2xl -z-10" />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="fade-in">
              <span className="inline-block px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4">
                About Me
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                A passionate developer building{" "}
                <span className="gradient-text">meaningful solutions</span>
              </h2>
            </div>

            <div className="space-y-4 text-text-secondary leading-relaxed fade-in">
              <p>
                I'm a Computer Science student and aspiring software developer
                with a deep passion for creating technology that makes a
                difference. My journey in software development has led me to
                explore diverse domains including web development, artificial
                intelligence, system development, and database design.
              </p>
              <p>
                I enjoy transforming real-world problems into practical software
                solutions. Whether it's building intelligent systems, designing
                responsive web applications, or developing mobile apps, I
                approach every project with curiosity and a commitment to
                quality.
              </p>
              <p>
                My interests span across software engineering, web development,
                artificial intelligence, system development, databases, and
                modern technology. I'm constantly learning and adapting to new
                technologies to stay at the forefront of the industry.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {aboutStats.map((stat, index) => (
                <div
                  key={index}
                  className="glass rounded-xl p-4 text-center glass-hover transition-all duration-300 fade-in"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="text-2xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
