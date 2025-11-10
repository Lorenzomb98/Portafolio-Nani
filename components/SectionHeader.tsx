type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ title, subtitle }: Props) {
  return (
    <div className="container-max py-12 text-center">
      <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-[0.25em]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl mx-auto text-sm uppercase tracking-[0.3em] text-neutral-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}
