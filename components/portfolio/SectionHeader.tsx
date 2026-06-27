type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-8">
      <p className="mb-2 font-mono text-sm uppercase tracking-[0.3em] text-muted">
        {label}
      </p>
      <div className="flex items-center gap-4">
        <h2 className="font-heading text-2xl font-semibold text-heading sm:text-3xl">
          {title}
        </h2>
        <div className="hidden h-px flex-1 bg-gradient-to-r from-card-border via-accent-cyan/30 to-transparent sm:block" />
      </div>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
