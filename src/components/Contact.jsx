import { useState, useRef } from "react";
import { useInView } from "../hooks/useInView";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from "./icons/SocialIcons";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("idle");
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.1 });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitted");
    setTimeout(() => setFormStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="section-padding relative" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Build Something <span className="gradient-text">Useful</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision. Feel free to reach out.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="fade-in">
            <div className="glass rounded-2xl p-8 h-full">
              <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Email</p>
                    <a
                      href="mailto:davidpaulkihogo@gmail.com"
                      className="text-text-primary hover:text-accent transition-colors duration-200"
                    >
                      davidpaulkihogo@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Phone</p>
                    <a
                      href="tel:+255627643701"
                      className="text-text-primary hover:text-accent transition-colors duration-200"
                    >
                      +255 627 643 701
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Location</p>
                    <p className="text-text-primary">Dar Es Salaam, Tanzania</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-dark-border/50">
                <p className="text-sm text-text-muted mb-4">Connect with me</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/dpkihogo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-200"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={20} />
                  </a>
                  <a
                    href="https://www.instagram.com/david_kihogo?utm_source=qr&igsh=MzdjNzNtb2NmZGZq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-200"
                    aria-label="Instagram"
                  >
                    <InstagramIcon size={20} />
                  </a>
                  <a
                    href="https://wa.me/qr/7W2YI4TVO2BCE1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-200"
                    aria-label="WhatsApp"
                  >
                    <WhatsAppIcon size={20} />
                  </a>
                  <a
                    href="mailto:davidpaulkihogo@gmail.com"
                    className="p-3 rounded-xl glass glass-hover text-text-secondary hover:text-accent transition-all duration-200"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="fade-in">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
              {formStatus === "submitted" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle size={48} className="text-green-400 mb-4" />
                  <p className="text-lg font-medium mb-2">
                    Message Ready to Send
                  </p>
                  <p className="text-sm text-text-secondary">
                    Huduma hii inakuja hivi karibuni. after Configured EmailJS
                    or Formspree to enable actual message delivery.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-dark-surface-2 border border-dark-border/50 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-dark-surface-2 border border-dark-border/50 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 bg-dark-surface-2 border border-dark-border/50 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                      placeholder="What's this about?"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 bg-dark-surface-2 border border-dark-border/50 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 resize-none"
                      placeholder="Tell me about your project or opportunity..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-dark-bg bg-accent hover:bg-accent-hover rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                  <p className="text-xs text-text-muted text-center">
                    This form is ready for EmailJS or Formspree integration.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
