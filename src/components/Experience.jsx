import {
  Code2,
  Braces,
  Atom,
  Rocket,
  Monitor,
  Star,
  LayoutTemplate,
  Plug,
  Quote,
} from "lucide-react";
import { timeline, services, testimonials } from "../data/data";

const timelineIcons = {
  code: Code2,
  js: Braces,
  atom: Atom,
  rocket: Rocket,
  monitor: Monitor,
  star: Star,
};

const serviceIcons = {
  monitor: Monitor,
  layout: LayoutTemplate,
  plug: Plug,
};

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
          My Journey
        </p>
        <h2 className="mb-14 text-3xl font-bold sm:text-4xl">
          Experience Timeline
        </h2>

        {/* Timeline */}
        <div className="relative mb-20 overflow-x-auto pb-4">
          <div className="flex min-w-[720px] items-start justify-between gap-2 sm:min-w-0">
            {timeline.map((item, idx) => {
              const Icon = timelineIcons[item.icon];
              const isActive = idx === 1;
              return (
                <div key={idx} className="relative flex flex-1 flex-col items-center text-center">
                  {idx !== 0 && (
                    <span className="absolute left-[-50%] top-6 h-px w-full bg-border-strong" />
                  )}
                  <span
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-border-strong bg-surface text-secondary"
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-text-primary">
                    {item.year}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-text-secondary">
                    {item.title}
                    <br />
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          {/* Services */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
              What I Do
            </p>
            <h3 className="mb-8 text-2xl font-bold">Services</h3>

            <div className="space-y-5">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                return (
                  <div
                    key={service.title}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-surface/60 p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h4 className="mb-1 font-semibold text-text-primary">
                        {service.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
              What Clients Say
            </p>
            <h3 className="mb-8 text-2xl font-bold">Testimonials</h3>

            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border bg-surface/60 p-6"
              >
                <Quote className="mb-4 text-primary/60" size={28} />
                <p className="mb-6 text-sm leading-relaxed text-text-secondary">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      {t.name}
                    </p>
                    <p className="text-xs text-text-secondary">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
