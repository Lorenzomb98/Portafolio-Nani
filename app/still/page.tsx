import SectionHeader from "@/components/SectionHeader";
import Gallery from "@/components/Gallery";

export default function StillPage() {
  const fallbacks = Array.from({ length: 12 }).map((_, i) => ({
    src: `https://picsum.photos/seed/still-${i}/1200/1600`,
  }));

  return (
    <>
      <SectionHeader
        title="Still"
        subtitle="Selected still photography - editorial and personal work."
      />
      <Gallery images={fallbacks} />
    </>
  );
}
