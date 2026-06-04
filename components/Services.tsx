const services = [
  {
    num: "01",
    icon: "📡",
    title: "Telecom Installation",
    titleTh: "ติดตั้งระบบโทรคมนาคม",
    desc: "ให้บริการติดตั้งระบบโทรคมนาคมครบวงจร ทั้งโครงข่ายสาย ไร้สาย และระบบสื่อสารองค์กรทุกขนาด",
    tags: ["Fiber Optic", "Wireless", "Network"],
  },
  {
    num: "02",
    icon: "🧹",
    title: "Cleaning Solutions",
    titleTh: "โซลูชันด้านความสะอาด",
    desc: "บริษัทโซลูชันด้านการทำความสะอาดสมัยใหม่ ที่ผสานนวัตกรรม เทคโนโลยีชีวภาพ และการใช้งานจริงในภาคปฏิบัติ เพื่อช่วยให้ธุรกิจยกระดับมาตรฐานสุขอนามัย พร้อมลดต้นทุนในระยะยาว",
    tags: ["Biotech", "Innovation", "Hygiene"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 relative">
      <div className="absolute left-0 top-1/2 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-3">บริการของเรา</p>
          <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-3">Services</h2>
          <p className="font-body font-300 text-white/40 text-sm leading-relaxed">
            บริการด้านโทรคมนาคมและโซลูชันความสะอาด โดยทีมงานผู้เชี่ยวชาญ
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((svc) => (
            <div key={svc.num} className="service-card border border-white/6 bg-white/2 p-7 relative overflow-hidden group">
              <span className="absolute right-5 top-3 font-display font-600 text-6xl text-white/4 select-none leading-none">
                {svc.num}
              </span>
              <div className="text-3xl mb-4 float">{svc.icon}</div>
              <p className="font-body text-xs text-accent/60 tracking-widest uppercase mb-1">{svc.title}</p>
              <h3 className="font-display font-600 text-lg text-white mb-3">{svc.titleTh}</h3>
              <p className="font-body font-300 text-white/50 text-sm leading-relaxed mb-5">{svc.desc}</p>
              <div className="flex flex-wrap gap-2">
                {svc.tags.map((t) => (
                  <span key={t} className="text-xs font-body px-3 py-1 border border-accent/20 text-accent/60 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}