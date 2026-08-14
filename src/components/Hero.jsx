import { useState, useEffect } from "react";
import {
  ArrowRight,
  Mail,
  Download,
  Terminal,
  Code2,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from "./icons/SocialIcons";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Computer Science Student & Software Developer";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/3 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 fade-in">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-sm text-text-secondary">
                Available for opportunities
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 fade-in">
              Hi, I'm <span className="gradient-text">David Kihogo</span>
            </h1>

            <div className="h-8 mb-6">
              <p className="text-lg md:text-xl text-text-secondary font-mono">
                {typedText}
                <span className="animate-pulse text-accent">|</span>
              </p>
            </div>

            <p className="text-base md:text-lg text-text-secondary max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed fade-in">
              I build modern web applications, software systems, and
              technology-driven solutions. With a strong interest in AI and
              emerging technologies, I transform real-world problems into
              practical, scalable software.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 fade-in">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-dark-bg bg-accent hover:bg-accent-hover rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5"
              >
                View My Projects
                <ArrowRight size={18} />
              </a>
              <a
                href="/DAVID_KIHOGO_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-text-primary glass glass-hover rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4 fade-in">
              <a
                href="https://github.com/Mrdavidkihogo"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={20} />
              </a>
              <a
                href="https://www.instagram.com/david_kihogo?utm_source=qr&igsh=MzdjNzNtb2NmZGZq"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-300"
                aria-label="Instagram Profile"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://wa.me/qr/7W2YI4TVO2BCE1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-300"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={20} />
              </a>
              <a
                href="mailto:davidpaulkihogo@gmail.com"
                className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Visual Element */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-full max-w-lg">
              {/* Main Code Card */}
              <div className="glass rounded-2xl p-6 shadow-2xl shadow-black/20 fade-in">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-xs text-text-muted font-mono">
                    developer.tsx
                  </span>
                </div>
                <div className="font-mono text-sm leading-relaxed space-y-1">
                  <div>
                    <span className="text-secondary-accent">const</span>{" "}
                    <span className="text-accent">developer</span> = {"{"}
                  </div>
                  <div className="pl-4">
                    <span className="text-text-secondary">name:</span>{" "}
                    <span className="text-green-400">"David Kihogo"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-text-secondary">role:</span>{" "}
                    <span className="text-green-400">"Software Developer"</span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-text-secondary">skills:</span> [{" "}
                    <span className="text-yellow-400">"React"</span>,{" "}
                    <span className="text-yellow-400">"Python"</span>,{" "}
                    <span className="text-yellow-400">"AI"</span> ],
                  </div>
                  <div className="pl-4">
                    <span className="text-text-secondary">passion:</span>{" "}
                    <span className="text-green-400">"Building solutions"</span>
                    ,
                  </div>
                  <div>{"}"};</div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 glass rounded-xl p-4 shadow-xl animate-bounce">
                <Terminal size={24} className="text-accent" />
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 shadow-xl animate-pulse">
                <Code2 size={24} className="text-secondary-accent" />
              </div>
              <div className="absolute top-1/2 -right-8 glass rounded-xl p-3 shadow-xl">
                <Sparkles size={20} className="text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-text-muted/30 flex items-start justify-center p-1.5">
          <div className="w-1 h-2.5 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
