import Link from "next/link";
import { FaGithub, FaInstagram, FaPinterest } from "react-icons/fa6";
import X from "@/components/icons/x-icon";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { socials } from "@/config/site";
import type { SocialLink } from "@/config/types";

const icons: Record<SocialLink["icon"], React.ReactNode> = {
  github: <FaGithub size={18} />,
  x: <X size="18" />,
  instagram: <FaInstagram size={18} />,
  pinterest: <FaPinterest size={18} className="fill-red-600" />,
};

export function Social() {
  return (
    <section className="cv-auto border-t border-dashed pt-6">
      <h2 className="section-heading">Socials</h2>
      <div className="-mb-px grid grid-cols-2 overflow-hidden max-sm:grid-cols-1">
        {socials.map((social) => (
          <Link
            key={social.id}
            href={social.href}
            {...(social.href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
            className="group micro-press block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground/40"
          >
            <div className="micro-transition relative flex items-center gap-3 overflow-hidden p-4 group-hover:bg-muted/10 group-focus-visible:bg-muted/10">
              <div className="blueprint-bg micro-transition pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-100" />
              <div className="micro-transition pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5 group-hover:ring-muted-foreground/10" />
              <div className="relative z-10 flex w-full items-center gap-3">
                <div className="micro-transition relative flex size-9 shrink-0 items-center justify-center rounded-sm bg-background text-muted-foreground ring-1 ring-inset ring-muted-foreground/5 group-hover:-translate-y-0.5 group-hover:text-foreground">
                  {icons[social.icon]}
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="text-sm font-medium leading-none">{social.platform}</span>
                  <span className="mt-1 truncate font-mono text-xs text-muted-foreground">{social.handle}</span>
                </div>
                <ArrowUpRight className="micro-transition ml-auto size-3.5 text-muted-foreground/30 opacity-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary group-hover:opacity-100 group-focus-visible:opacity-100" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
