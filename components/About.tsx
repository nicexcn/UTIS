export default function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-accent/3 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Label */}
        <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-4">เกี่ยวกับเรา</p>

        {/* Headline */}
        <div className="mb-14">
          <h2 className="font-display font-700 text-4xl md:text-6xl text-white leading-tight mb-3">
            We make cleaning
            <span className="text-accent"> smarter,</span>
            <br />
            <span className="text-accent">safer,</span> and more sustainable
          </h2>
          <div className="h-px w-16 bg-accent/40 mt-6" />
        </div>

        {/* Quote */}
        <div className="border-l-2 border-accent pl-6 mb-14">
          <p className="font-display font-300 text-white/40 text-xs tracking-widest uppercase mb-1">
            Company Philosophy
          </p>
          <p className="font-display font-600 text-white text-xl md:text-2xl">
            &ldquo;ความมุ่งมั่นสู่มาตรฐานใหม่ของการทำความสะอาด&rdquo;
          </p>
        </div>

        {/* Mission / Vision */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Mission */}
          <div className="group border border-white/8 bg-white/3 p-8 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 border border-accent/40 flex items-center justify-center text-accent text-xs font-display font-700">
                01
              </div>
              <p className="text-accent text-xs font-body tracking-[0.25em] uppercase">Mission</p>
            </div>
            <p className="font-body text-xs text-accent/50 italic mb-5">
              &ldquo;Beyond Surface, Towards Sustainability&rdquo;
            </p>
            <p className="font-body font-300 text-white/60 text-sm leading-relaxed">
              ยกระดับมาตรฐานสุขอนามัยที่ไม่จำกัดอยู่แค่พื้นที่ใดพื้นที่หนึ่ง
              แต่สร้างสภาพแวดล้อมที่ดีในระยะยาวและปลอดภัยต่อทุกชีวิต
            </p>
          </div>

          {/* Vision */}
          <div className="group border border-white/8 bg-white/3 p-8 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 border border-accent/40 flex items-center justify-center text-accent text-xs font-display font-700">
                02
              </div>
              <p className="text-accent text-xs font-body tracking-[0.25em] uppercase">Vision</p>
            </div>
            <div className="mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-accent/40">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2"/>
                <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.2"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
              </svg>
            </div>
            <p className="font-body font-300 text-white/60 text-sm leading-relaxed">
              พัฒนานวัตกรรมความสะอาดที่แก้ปัญหาถึงต้นตอ
              เพื่อปกป้องสุขภาพของผู้คนและดูแลโลกใบนี้อย่างยั่งยืน
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}