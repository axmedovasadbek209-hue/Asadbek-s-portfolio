import { MapPin, Briefcase, Sparkles } from "lucide-react";

const facts = [
  { icon: MapPin, text: "Based in Uzbekistan" },
  { icon: Briefcase, text: "Available for freelance" },
  { icon: Sparkles, text: "Open to work" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
          About Me
        </p>
        <h2 className="mb-10 text-3xl font-bold sm:text-4xl">About Me</h2>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="leading-relaxed text-text-secondary">
              I&apos;m Asadbek, a Frontend Developer who loves building clean,
              modern and functional websites. I enjoy turning ideas into real
              products and always focus on writing clean code and creating
              great user experiences.
            </p>

            <ul className="mt-8 space-y-4">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-text-primary">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface text-secondary">
                    <Icon size={16} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-bg to-surface p-6 shadow-2xl">
              <div className="flex h-full flex-col justify-between">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="space-y-2 font-mono text-[11px] leading-relaxed text-secondary/80">
                  <p><span className="text-primary">const</span> dev = {"{"}</p>
                  <p className="pl-4">name: <span className="text-accent">'Asadbek'</span>,</p>
                  <p className="pl-4">role: <span className="text-accent">'Frontend Developer'</span>,</p>
                  <p className="pl-4">stack: [<span className="text-accent">'React'</span>, <span className="text-accent">'JS'</span>],</p>
                  <p>{"}"}</p>
                </div>
                <div className="h-2 w-2/3 rounded-full bg-primary/20" />
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl border border-border-strong bg-surface/90 px-5 py-4 shadow-xl backdrop-blur">
              <span className="text-2xl font-bold text-primary">1.5+</span>
              <span className="text-xs leading-tight text-text-secondary">
                Years of learning
                <br /> &amp; building
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
