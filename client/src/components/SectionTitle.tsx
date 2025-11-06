interface SectionTitleProps {
  number?: string;
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ number, title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-6 section-title-wrapper">
      <div className="flex items-baseline gap-3 keep-together">
        {number && (
          <span className="text-4xl font-bold text-primary">{number}</span>
        )}
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-base text-muted-foreground mt-2 ml-12">
          {subtitle}
        </p>
      )}
      <div className="h-1 bg-gradient-to-r from-primary to-transparent mt-4 rounded-full w-32" />
    </div>
  );
}
