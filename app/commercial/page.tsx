import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";

const projects = [
  { title: "Brand A - SS24", seed: "brand-a", discipline: "Lookbook" },
  { title: "Brand B - FW24", seed: "brand-b", discipline: "Campaign" },
  { title: "Studio C - Editorial", seed: "studio-c", discipline: "Editorial" },
  { title: "Agency D - Campaign", seed: "agency-d", discipline: "Beauty" },
  { title: "Label E - Lookbook", seed: "label-e", discipline: "Fashion" },
  { title: "Artist F - Cover", seed: "artist-f", discipline: "Music" },
];

export default function CommercialPage() {
  return (
    <>
      <SectionHeader
        title="Commercial"
        subtitle="Selected commissions and brand collaborations."
      />

      <div className="container-max grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article
            key={p.seed}
            className="flex flex-col gap-4 border border-black/10 p-4"
          >
            <div className="relative aspect-[4/5] overflow-hidden border border-black/5">
              <Image
                src={`https://picsum.photos/seed/${p.seed}/1200/1600`}
                alt={p.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                {p.discipline}
              </p>
              <h3 className="mt-2 text-lg font-display uppercase tracking-[0.2em]">
                {p.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
