import Image from "next/image";
import type { CSSProperties } from "react";

type Polaroid = {
  src: string;
  alt: string;
  caption: string;
  rotation: number;
  aspect: "square" | "portrait" | "video";
};

const aspectClass: Record<Polaroid["aspect"], string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  video: "aspect-video",
};

const columnA: Polaroid[] = [
  {
    src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
    alt: "Mixed breed dog at park",
    caption: "Charlie & Luna at Elm Park",
    rotation: -2,
    aspect: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=800&q=80",
    alt: "Bulldog mix resting",
    caption: "Rest stop vibes",
    rotation: 3,
    aspect: "portrait",
  },
];

const columnC: Polaroid[] = [
  {
    src: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=800&q=80",
    alt: "Corgi mix exploration",
    caption: "Oak Street exploration!",
    rotation: -4,
    aspect: "square",
  },
];

const middlePolaroid: Polaroid = {
  src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
  alt: "Scruffy mix dog",
  caption: "Benji waiting for treats",
  rotation: 1,
  aspect: "video",
};

function PolaroidCard({ p }: { p: Polaroid }) {
  const style = { "--rotation": `${p.rotation}deg` } as CSSProperties;
  return (
    <div className="polaroid" style={style}>
      <div className={`relative w-full ${aspectClass[p.aspect]}`}>
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes="(min-width: 768px) 22rem, 100vw"
          className="object-cover"
        />
      </div>
      <p className="font-handwritten text-2xl text-center pt-4 text-bark/80">
        {p.caption}
      </p>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-bark mb-4">
            Happy Pups Collective
          </h2>
          <p className="text-lg text-bark/70 font-medium">
            Candid snaps from our neighborhood wanderings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="space-y-12 md:pt-8">
            {columnA.map((p) => (
              <PolaroidCard key={p.caption} p={p} />
            ))}
          </div>

          <div className="space-y-12">
            <PolaroidCard p={middlePolaroid} />
            <div className="bg-sunny/20 p-10 rounded-[3rem] border-2 border-dashed border-sunny flex flex-col items-center justify-center text-center gap-4">
              <span className="material-symbols-outlined text-5xl text-terracotta">
                volunteer_activism
              </span>
              <h4 className="text-xl font-bold">Want your pup here?</h4>
              <p className="text-sm font-medium">
                We always carry a camera to capture the best unpolished
                moments.
              </p>
            </div>
          </div>

          <div className="space-y-12 md:pt-16">
            {columnC.map((p) => (
              <PolaroidCard key={p.caption} p={p} />
            ))}
            <div
              className="polaroid"
              style={{ "--rotation": "2deg" } as CSSProperties}
            >
              <div className="bg-cream h-64 flex flex-col items-center justify-center p-8 gap-4 border border-bark/5">
                <span className="material-symbols-outlined text-terracotta text-4xl">
                  favorite
                </span>
                <p className="font-handwritten text-2xl text-center text-bark/70">
                  &ldquo;The best part of our day.&rdquo;
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-sage">
                  — PawsAndGo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
