import { Link } from "react-router";
import { Mail } from "lucide-react";
import { profile } from "../../data/profile";
import { navigation } from "../../data/navigation";
import { socialLinks } from "../../data/social";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-lg font-bold text-ink">
            {profile.name}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
            {profile.title} · {profile.subtitle}. Based in {profile.location}.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            <Mail size={16} />
            {profile.email}
          </a>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Pages
          </p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navigation.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-slate-600 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Elsewhere
          </p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="rounded-full border border-slate-200 p-2.5 text-slate-600 transition hover:border-brand-200 hover:text-brand-600"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-500">
        © {year} {profile.name}
      </div>
    </footer>
  );
}
