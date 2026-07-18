import { Send, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon } from "./BrandIcons";
import { contactInfo } from "../data/data";

const socials = [
  { icon: GithubIcon, href: contactInfo.githubUrl },
  { icon: InstagramIcon, href: contactInfo.instagramUrl },
  { icon: Send, href: contactInfo.telegramUrl },
  { icon: Mail, href: `mailto:${contactInfo.email}` },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#home" className="text-xl font-bold text-text-primary">
          A<span className="text-primary">.</span>
        </a>
        <p className="text-xs text-text-secondary">
          © {new Date().getFullYear()} Asadbek. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-text-secondary">
          {socials.map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
