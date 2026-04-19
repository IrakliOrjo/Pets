export default function Footer() {
  return (
    <footer className="bg-bark text-cream w-full rounded-t-[4rem] mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 px-10 py-16 max-w-7xl mx-auto">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a
            href="#"
            className="text-2xl font-bold text-sunny flex items-center gap-2"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              pets
            </span>
            PawsAndGo
          </a>
          <p className="text-cream/60 max-w-xs text-center md:text-left">
            An organic, community-focused dog walking group dedicated to happy
            tails and healthy socialization.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-10">
          <div className="flex flex-col gap-3">
            <span className="font-bold text-sunny">Neighborhoods</span>
            <a className="text-cream/70 hover:text-white transition-colors" href="#">
              Oak Ridge
            </a>
            <a className="text-cream/70 hover:text-white transition-colors" href="#">
              Maple Square
            </a>
            <a className="text-cream/70 hover:text-white transition-colors" href="#">
              River Path
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-bold text-sunny">Care</span>
            <a className="text-cream/70 hover:text-white transition-colors" href="#">
              Treat Recipe
            </a>
            <a className="text-cream/70 hover:text-white transition-colors" href="#">
              Group Policy
            </a>
            <a className="text-cream/70 hover:text-white transition-colors" href="#">
              Safety First
            </a>
          </div>
        </div>

        <div className="flex gap-4">
          <a
            href="#"
            aria-label="Instagram"
            className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center text-sunny hover:bg-sunny hover:text-bark transition-all"
          >
            <span className="material-symbols-outlined text-2xl">camera</span>
          </a>
          <a
            href="#contact"
            aria-label="Email"
            className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center text-sunny hover:bg-sunny hover:text-bark transition-all"
          >
            <span className="material-symbols-outlined text-2xl">mail</span>
          </a>
        </div>
      </div>
      <div className="border-t border-cream/10 py-8 text-center text-cream/40 text-sm">
        © {new Date().getFullYear()} PawsAndGo. Made with love for mixed-breeds everywhere.
      </div>
    </footer>
  );
}
