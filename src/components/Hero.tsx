import Image from "next/image";

export default function Hero() {
  return (
    <header
      id="about"
      className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative z-10 space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-sunny/30 text-terracotta px-4 py-1.5 rounded-full font-bold text-sm">
            <span
              className="material-symbols-outlined text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              eco
            </span>
            Neighborhood-Grown Care
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-bark leading-[1.1]">
            Rooted in Your <br />
            <span className="text-terracotta">Community.</span>
          </h1>

          <p className="text-xl text-bark/70 font-medium max-w-lg leading-relaxed">
            Expert-led socialization for the neighborhood&apos;s best pups. We
            specialize in small-group dynamics, local park expertise, and the
            love your dog deserves.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#contact"
              className="inline-flex justify-center items-center gap-2 bg-sage text-white px-8 py-4 rounded-full font-bold shadow-md hover:bg-sage/90 transition-all text-lg"
            >
              Start Walking
              <span className="material-symbols-outlined">pets</span>
            </a>
            <a
              href="#services"
              className="inline-flex justify-center items-center gap-2 bg-sunny text-bark px-8 py-4 rounded-full font-bold hover:bg-sunny/80 transition-colors text-lg"
            >
              Our Hand-Crafted Treats
            </a>
          </div>

          <div className="pt-8 flex flex-wrap gap-6 text-sm font-semibold text-bark/60">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sage">
                verified_user
              </span>
              Neighbor Recommended
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sage">
                bakery_dining
              </span>
              Hand-Crafted Treats
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute -inset-10 bg-sunny rounded-full blur-3xl opacity-20 -z-10" />
          <div className="relative w-full max-w-lg aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white transform -rotate-1">
            <Image
              src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80"
              alt="Mixed breed dog playing in a neighborhood park"
              fill
              priority
              sizes="(min-width: 1024px) 32rem, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-cream flex items-center gap-3">
              <div className="bg-sunny p-2 rounded-xl">
                <span className="material-symbols-outlined text-terracotta">
                  volunteer_activism
                </span>
              </div>
              <span className="font-bold text-bark italic">
                &ldquo;Always candid, always fun.&rdquo;
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
