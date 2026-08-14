import { Mail, ArrowUp } from "lucide-react";
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from "./icons/SocialIcons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-dark-border/50 bg-dark-bg">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <a href="#home" className="text-xl font-bold gradient-text">
              David Kihogo
            </a>
            <p className="text-sm text-text-muted mt-2">
              Computer Science Student • Software Developer • Technology
              Enthusiast
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="#home"
              className="text-sm text-text-secondary hover:text-accent transition-colors duration-200"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-sm text-text-secondary hover:text-accent transition-colors duration-200"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-sm text-text-secondary hover:text-accent transition-colors duration-200"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-sm text-text-secondary hover:text-accent transition-colors duration-200"
            >
              Contact
            </a>
          </div>

          {/* Social & Back to Top */}
          <div className="flex items-center justify-end gap-3">
            <a
              href="https://github.com/Mrdavidkihogo"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-dark-surface-2 transition-all duration-200"
              aria-label="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href="https://www.instagram.com/david_kihogo?utm_source=qr&igsh=MzdjNzNtb2NmZGZq"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-dark-surface-2 transition-all duration-200"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://wa.me/qr/7W2YI4TVO2BCE1"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-dark-surface-2 transition-all duration-200"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={18} />
            </a>
            <a
              href="mailto:davidpaulkihogo@gmail.com"
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-dark-surface-2 transition-all duration-200"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-dark-surface-2 transition-all duration-200"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-dark-border/50 text-center">
          <p className="text-sm text-text-muted">
            © {2026} David Kihogo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
