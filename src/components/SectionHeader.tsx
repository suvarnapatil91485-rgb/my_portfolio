interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-sm font-semibold tabular-nums text-[#8b80ff]">
          {index}.
        </span>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl text-balance">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#a3aac2]">
          {subtitle}
        </p>
      )}
      <div aria-hidden="true" className="mt-5 h-px w-full gradient-hairline" />
    </div>
  );
}
