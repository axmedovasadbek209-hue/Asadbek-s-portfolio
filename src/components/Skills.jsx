import {
  Code2,
  Braces,
  FileCode2,
  Atom,
  Wind,
  GitBranch,
  Zap,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";

const stack = [
  { name: "HTML5", icon: Code2 },
  { name: "CSS3", icon: FileCode2 },
  { name: "JavaScript", icon: Braces },
  { name: "React", icon: Atom },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: GithubIcon },
  { name: "Vite", icon: Zap },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
          My Tech Stack
        </p>
        <h2 className="mb-12 text-3xl font-bold sm:text-4xl">
          Technologies I Use
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {stack.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface/60 px-4 py-6 text-center transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-surface"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg text-text-primary transition-colors group-hover:text-primary">
                <Icon size={22} />
              </span>
              <span className="text-xs font-medium text-text-secondary">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
