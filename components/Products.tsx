interface Product {
  logo: string;
  brand: string;
  name: string;
  tagline: string;
  bullets: string[];
  color: string;
  border: string;
  accent: string;
  glow: string;
}

const products: Product[] = [
  {
    logo: "/biozyme-logo.png",
    brand: "BIOZYME",
    name: "พลังเอนไซม์ธรรมชาติ",
    tagline: "Natural Enzyme Technology",
    bullets: [
      "จุลินทรีย์ย่อยของเสีย และต้นตอของกลิ่นสารอินทรีย์ โปรตีน แป้ง และตะกอน",
      "เป็นมิตรต่อสิ่งแวดล้อม และปลอดภัยต่อผู้ใช้งาน",
    ],
    color: "rgba(34,197,94,0.06)",
    border: "rgba(34,197,94,0.18)",
    accent: "#22c55e",
    glow: "rgba(34,197,94,0.15)",
  },
  {
    logo: "/keeen-logo.png",
    brand: "KEEEN",
    name: "นวัตกรรม Bio-organic Technology",
    tagline: "Bio-organic Innovation",
    bullets: [
      "ขจัดคราบไขมัน คราบสกปรกในพื้นที่ต่างๆ ได้อย่างหมดจด",
      "นวัตกรรมฆ่าเชื้อต่างๆ ได้ 99.99%",
      "มีส่วนผสมของจุลินทรีย์ธรรมชาติที่ช่วยลดผลสารตกค้างต่อผู้ใช้และสิ่งแวดล้อม",
    ],
    color: "rgba(0,198,255,0.06)",
    border: "rgba(0,198,255,0.18)",
    accent: "#00c6ff",
    glow: "rgba(0,198,255,0.15)",
  },
  {
    logo: "/pudu-logo.png",
    brand: "PUDU ROBOTIC",
    name: "หุ่นยนต์อัจฉริยะยกระดับความสะอาดได้อย่างหมดจด",
    tagline: "Smart Cleaning Robot",
    bullets: [
      "เทคโนโลยีทำความสะอาด นำทางแม่นยำ",
      "เพิ่มประสิทธิภาพ ลดต้นทุนแรงงาน",
    ],
    color: "rgba(168,85,247,0.06)",
    border: "rgba(168,85,247,0.18)",
    accent: "#a855f7",
    glow: "rgba(168,85,247,0.15)",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-28 relative">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[500px] h-[400px] bg-accent/4 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-3">ผลิตภัณฑ์</p>
          <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-3">Our Products</h2>
        </div>

        {/* Tagline banner */}
        <div className="text-center mb-14">
          <p className="font-display font-600 text-accent text-lg md:text-xl mb-3">
            Innovation + Bio Technology for Higher Hygiene, Lower Cost
          </p>
          <p className="font-body font-300 text-white/45 text-sm max-w-2xl mx-auto leading-relaxed">
            บริษัทโซลูชันด้านการทำความสะอาดสมัยใหม่ ที่ผสานนวัตกรรม เทคโนโลยีชีวภาพ
            และการใช้งานจริงในภาคปฏิบัติ เพื่อช่วยให้ธุรกิจยกระดับมาตรฐานสุขอนามัย
            พร้อมลดต้นทุนในระยะยาว
          </p>
        </div>

        {/* Product cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="service-card relative flex flex-col overflow-hidden"
              style={{ background: p.color, border: `1px solid ${p.border}` }}
            >
              {/* Top colored bar */}
              <div className="h-1 w-full" style={{ background: p.accent, opacity: 0.6 }} />

              {/* Logo area */}
              <div
                className="flex items-center justify-center px-6 bg-white"
                style={{ borderBottom: `1px solid ${p.border}`, minHeight: "160px" }}
              >
                <img
                  src={p.logo}
                  alt={p.brand}
                  className={p.brand === "BIOZYME" ? "h-24 w-auto object-contain" : "h-16 w-auto object-contain"}
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p
                  className="font-body text-[10px] tracking-[0.3em] uppercase mb-2"
                  style={{ color: p.accent }}
                >
                  {p.tagline}
                </p>
                <h3 className="font-display font-700 text-white text-base leading-snug mb-5">
                  {p.name}
                </h3>

                {/* Bullet points */}
                <ul className="flex flex-col gap-3 flex-1">
                  {p.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: p.accent, opacity: 0.7 }}
                      />
                      <span className="font-body font-300 text-white/55 text-xs leading-relaxed">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-6 pt-5" style={{ borderTop: `1px solid ${p.border}` }}>
                  <a
                    href="#contact"
                    className="flex items-center gap-2 text-xs font-body tracking-widest uppercase transition-all duration-200 hover:gap-3"
                    style={{ color: p.accent }}
                  >
                    สอบถามข้อมูล
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}