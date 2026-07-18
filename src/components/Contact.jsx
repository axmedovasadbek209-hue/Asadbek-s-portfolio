import { Mail, Send, MapPin, Phone, ArrowRight } from "lucide-react";
import { GithubIcon, InstagramIcon } from "./BrandIcons";
import { contactInfo } from "../data/data";

const links = [
  {
    icon: Phone,
    label: "Phone",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: Send,
    label: "Telegram",
    value: contactInfo.telegram,
    href: contactInfo.telegramUrl,
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: contactInfo.instagram,
    href: contactInfo.instagramUrl,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: contactInfo.github,
    href: contactInfo.githubUrl,
  },
  {
    icon: MapPin,
    label: "Location",
    value: contactInfo.location,
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
          Let&apos;s Work Together
        </p>
        <h2 className="mb-3 text-3xl font-bold sm:text-4xl">
          Have a project in mind?
        </h2>
        <p className="mb-14 max-w-lg text-text-secondary">
          Let&apos;s build something amazing together.
        </p>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            {links.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface/60 p-5 transition-colors hover:border-primary/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-xs text-text-secondary">{label}</p>
                    <p className="font-medium text-text-primary">{value}</p>
                  </div>
                </div>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </div>

          <form
            className="space-y-4 rounded-2xl border border-border bg-surface/60 p-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Your Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-xl border border-border-strong bg-bg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Your Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full rounded-xl border border-border-strong bg-bg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl border border-border-strong bg-bg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              Get In Touch <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
