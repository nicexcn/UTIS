export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />

      {/* Corner decorations */}
      <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-accent/20" />
      <div className="absolute top-24 right-8 w-12 h-12 border-t border-r border-accent/20" />
      <div className="absolute bottom-16 left-8 w-12 h-12 border-b border-l border-accent/20" />
      <div className="absolute bottom-16 right-8 w-12 h-12 border-b border-r border-accent/20" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Badge */}
        <div className="animate-fade-up-1 inline-flex items-center gap-2 px-4 py-1.5 border border-accent/30 rounded-full text-accent text-xs font-body tracking-widest uppercase mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Telecommunication &amp; IT Solutions
        </div>

        {/* UTIS big */}
        <h1 className="animate-fade-up-2 font-display font-800 text-[5rem] md:text-[9rem] lg:text-[13rem] leading-none tracking-tight text-white mb-6">
          UTIS
        </h1>

        {/* Divider */}
        <div className="animate-fade-up-3 flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent/50" />
          <div className="w-1 h-1 bg-accent/50 rotate-45" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent/50" />
        </div>

        <p className="animate-fade-up-3 font-body font-300 text-sm text-white/40 tracking-[0.2em] uppercase mb-2">
          Universal Telecommunication &amp; Information Service
        </p>
        <p className="animate-fade-up-4 font-body font-300 text-xs text-white/25 mb-10">
          บริษัท ยูนิเวอร์แซล เทเลคอมมูนิเคชั่น แอนด์ อินฟอร์เมชั่น เซอร์วิส จำกัด
        </p>

        {/* CTA */}
        <div className="animate-fade-up-5 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="px-8 py-3 bg-accent text-navy-950 font-display font-600 text-sm tracking-wider uppercase hover:bg-accent/90 transition-all duration-200 hover:shadow-[0_0_30px_rgba(0,198,255,0.3)]"
          >
            ดูบริการของเรา
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-white/20 text-white/70 font-display font-600 text-sm tracking-wider uppercase hover:border-accent/50 hover:text-accent transition-all duration-200"
          >
            ติดต่อเรา
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 pointer-events-none">
        <span className="text-xs tracking-widest uppercase font-body">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
