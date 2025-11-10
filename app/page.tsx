import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      <section className="container-max text-center pt-16 sm:pt-24 pb-12">
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          Photographer - Director
        </p>
        <h1 className="mt-4 text-4xl sm:text-6xl font-display uppercase tracking-[0.25em]">
          Nani Studio
        </h1>
        <p className="mt-6 text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto">
          Editorial stills, cinematic motion, and bespoke commercial work. A
          curated body of images built on natural light, intimacy, and timeless
          styling.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4 text-xs uppercase tracking-[0.3em]">
          <Link
            href="/still"
            className="rounded-full border border-black px-6 py-3"
          >
            Still Portfolio
          </Link>
          <Link
            href="/motion"
            className="rounded-full bg-black text-white px-6 py-3"
          >
            Motion Reel
          </Link>
        </div>
      </section>

      <section className="container-max pb-12">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <figure className="relative aspect-[3/4] overflow-hidden border border-black/10">
            <Image
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1600&auto=format&fit=crop"
              alt="Editorial portrait"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
              priority
            />
          </figure>
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <figure className="relative aspect-[4/5] overflow-hidden border border-black/10">
              <Image
                src="https://images.unsplash.com/photo-1475180098004-ca77a66827be?q=80&w=1200&auto=format&fit=crop"
                alt="Studio portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </figure>
            <div className="flex flex-col justify-between border border-black/10 px-6 py-8 text-sm uppercase tracking-[0.3em] text-neutral-500">
              <div>
                <p>Still</p>
                <p className="text-3xl font-display text-black tracking-[0.15em] mt-2">
                  35mm / Medium Format
                </p>
              </div>
              <div className="mt-8">
                <p>Motion</p>
                <p className="text-3xl font-display text-black tracking-[0.15em] mt-2">
                  Super 8 / Digital
                </p>
              </div>
              <div className="mt-8">
                <p>Commercial</p>
                <p className="text-3xl font-display text-black tracking-[0.15em] mt-2">
                  Fashion / Beauty / Lifestyle
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-max py-12 border-t border-black/10">
        <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
          {["Still", "Motion", "Commercial"].map((label) => (
            <div key={label} className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                {label}
              </p>
              <p className="text-lg font-display uppercase tracking-[0.2em]">
                {label === "Still"
                  ? "Editorial + Portrait"
                  : label === "Motion"
                    ? "Short Form + Reel"
                    : "Campaign + Lookbook"}
              </p>
              <Link
                href={`/${label.toLowerCase()}`}
                className="text-xs uppercase tracking-[0.3em] link-underline"
              >
                View {label}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
