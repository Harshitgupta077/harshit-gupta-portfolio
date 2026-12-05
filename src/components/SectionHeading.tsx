import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={`mb-14 ${align === "center" ? "text-center mx-auto" : ""} max-w-2xl`}
    >
      <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary dark:text-primary-light">
        {eyebrow}
      </span>
      <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="opacity-65 mt-4 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
