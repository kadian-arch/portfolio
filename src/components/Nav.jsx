import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Shield, Menu, X } from "lucide-react";

const LINKS = [
  { label: "About",    href: "#about" },
  { label: "Work",     href: "#work" },
  { label: "Skills",   href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Writing",  href: "#writing" },
  { label: "Contact",  href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav link for the section currently in view.
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-base/80 backdrop-blur-xl border-b border-edge" : "bg-transparent"
      }`}
    >
      {/* Reading-progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-accent via-accent2 to-accent"
      />

      <nav className="container-x flex items-center justify-between h-16">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center group-hover:border-accent/50 transition-colors">
            <Shield size={16} className="text-accent" />
          </span>
          <span className="leading-none">
            <span className="block font-display font-extrabold tracking-tight text-ink text-[15px]">
              Donalsien
            </span>
            <span className="block font-mono text-[9px] tracking-[0.2em] text-faint uppercase">
              kda // security
            </span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative text-[13px] font-semibold transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {l.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent"
                  />
                )}
              </a>
            );
          })}
          <a href="#contact" className="btn-primary !py-2 !px-4">Get in touch</a>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-base/95 backdrop-blur-xl border-b border-edge">
          <div className="container-x py-4 flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-semibold ${
                  active === l.href ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
