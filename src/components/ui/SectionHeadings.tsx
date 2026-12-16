interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={
        "mb-10 max-w-2xl " + (align === "center" ? "mx-auto text-center" : "")
      }
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">
          {eyebrow}
        </p>
      )}

      <Tag
        className={
          "font-bold tracking-tight text-ink " +
          (Tag === "h1" ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl")
        }
      >
        {title}
      </Tag>

      {description && (
        <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
      )}
    </div>
  );
}
