export default function HomeView() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/4 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-3">Smart Home Solution</p>
          <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-3">
            แผนผังดูแลบ้านอัจฉริยะ
          </h2>
          <p className="font-body font-300 text-white/45 text-sm md:text-base max-w-lg mx-auto">
            แก้ไขปัญหาตรงจุดด้วย 3 ผลิตภัณฑ์หลัก
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent/40" />
            <div className="w-1.5 h-1.5 bg-accent/50 rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent/40" />
          </div>
        </div>

        {/* Image */}
        <div
          className="relative border border-white/8 overflow-hidden"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/40 z-10" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/40 z-10" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/40 z-10" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/40 z-10" />

          <img
            src="/home-view.png"
            alt="แผนผังดูแลบ้านอัจฉริยะ"
            className="w-full h-auto object-contain"
          />
        </div>

      </div>
    </section>
  );
}