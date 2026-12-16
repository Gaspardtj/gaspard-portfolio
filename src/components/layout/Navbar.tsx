import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { FileText, Menu, X } from "lucide-react";
import { images } from "../../data/images";
import { navigation } from "../../data/navigation";
import { profile } from "../../data/profile";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors " +
  (isActive
    ? "bg-brand-50 text-brand-700"
    : "text-slate-600 hover:bg-slate-100 hover:text-ink");

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-50 border-b backdrop-blur-md transition-colors " +
        (scrolled || isOpen
          ? "border-slate-200 bg-white/85"
          : "border-transparent bg-slate-50/70")
      }
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <NavLink
          to="/"
          className="group flex items-center gap-3"
          aria-label={`${profile.name}, home`}
          onClick={() => setIsOpen(false)}
        >
          <img
            src={images.profile}
            alt=""
            className="h-10 w-10 rounded-full object-cover object-[center_25%] ring-2 ring-white shadow-sm transition group-hover:ring-brand-200"
          />
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-bold text-ink">
              {profile.name}
            </span>
            <span className="block text-xs text-slate-500">
              {profile.title}
            </span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 lg:inline-flex"
        >
          <FileText size={16} />
          Resume
        </a>

        <button
          type="button"
          className="rounded-full p-2 text-ink hover:bg-slate-100 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isOpen && (
        <div className="flex flex-col gap-1 border-t border-slate-200 px-5 py-4 lg:hidden">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white"
          >
            <FileText size={16} />
            View Resume
          </a>
        </div>
      )}
    </header>
  );
}
