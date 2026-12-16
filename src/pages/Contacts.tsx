import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import SectionHeading from "../components/ui/SectionHeadings";
import { profile } from "../data/profile";
import { socialLinks, whatsappUrl } from "../data/social";

export default function Contact() {
  const contactMethods = [
    {
      name: "Email",
      detail: profile.email,
      url: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      name: "WhatsApp",
      detail: "+254 701 311 114",
      url: whatsappUrl,
      icon: FaWhatsapp,
    },
    {
      name: "LinkedIn",
      detail: "linkedin.com/in/gaspard-tumusiime",
      url: profile.linkedin,
      icon: FaLinkedin,
    },
    {
      name: "Resume",
      detail: "View or download the PDF",
      url: profile.resumeUrl,
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-16">
      <section>
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Let's talk"
          description="Whether it's an internship, a website for your organisation or a collaboration idea, I'd be glad to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {contactMethods.map(({ name, detail, url, icon: Icon }) => {
              const external = url.startsWith("http") || url.endsWith(".pdf");
              return (
                <a
                  key={name}
                  href={url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex flex-col justify-between gap-8 rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                      <Icon size={22} />
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="text-slate-400 transition group-hover:text-brand-600"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-ink">{name}</h2>
                    <p className="mt-1 break-words text-sm text-slate-600">
                      {detail}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          <aside className="relative h-fit overflow-hidden rounded-3xl bg-brand-600 p-8 text-white">
            <div className="relative">
              <h2 className="text-2xl font-bold">Prefer a quick chat?</h2>
              <p className="mt-4 leading-7 text-blue-100">
                WhatsApp is the fastest way to reach me directly.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
              >
                <FaWhatsapp size={18} />
                Chat on WhatsApp
              </a>

              <p className="mt-8 flex items-center gap-2 text-sm text-blue-100">
                <MapPin size={16} />
                {profile.location}
              </p>

              <div className="mt-6 flex gap-2 border-t border-white/20 pt-6">
                {socialLinks.map(({ name, url, icon: Icon }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="rounded-full border border-white/30 p-2.5 text-blue-50 transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
