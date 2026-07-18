import { ArrowRight, ChevronDown } from "lucide-react";
import profilePhoto from "../assets/profile.jpeg";

export default function Hero() {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-20 items-center overflow-hidden px-6 pt-10 lg:px-10"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-[360px] w-[360px] rounded-full bg-secondary/10 blur-[110px]" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Frontend Developer
          </span>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building Modern
            <br />
            <span className="text-gradient">Web Experiences.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-text-secondary">
            I build fast, responsive and user-friendly web applications
            using React, JavaScript and modern technologies.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={scrollTo("projects")}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              onClick={scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-primary/10"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">
          <div className="absolute inset-0 rounded-full border border-primary/30" />
          <div className="absolute inset-6 animate-pulse rounded-full border border-secondary/20" />
          <div className="relative flex h-[78%] w-[78%] items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary/40 via-surface to-bg shadow-[0_0_80px_-15px_rgba(108,99,255,0.5)]">
            <img
              src={profilePhoto}
              alt="Asadbek, Frontend Developer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={scrollTo("about")}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-text-secondary sm:flex"
      >
        Scroll Down
        <ChevronDown size={16} className="animate-bounce text-primary" />
      </a>
    </section>
  );
}
