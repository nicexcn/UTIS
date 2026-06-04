"use client";

import { useState } from "react";

const info = [
  {
    label: "ที่อยู่",
    value: "520 Room A5, Thammanoonvithi Rd., Hat Yai , Hat Yai , Songkhla 90110 Thailand",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 1C5 1 2 3.5 2 7c0 4 6 9 6 9s6-5 6-9c0-3.5-3-6-6-6z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="8" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    label: "โทรศัพท์",
    value: "090-168-8841 , 093-559-5959",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 2.5h3l1.5 3-2 1.5a8 8 0 004 4l1.5-2 3 1.5V14a1 1 0 01-1 1C5.3 15 1 10.7 1 3.5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1Cr5YkASbc/?mibextid=wwXIfr",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@utis_clean1?_r=1&_t=ZS-96VpWD0EmvM",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [showQR, setShowQR] = useState(false);

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,198,255,0.05) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="border border-white/6 bg-white/2 p-10 md:p-14">

          {/* Header */}
          <div className="mb-12">
            <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-3">ติดต่อเรา</p>
            <h2 className="font-display font-700 text-4xl text-white leading-snug mb-3">
              พร้อมให้บริการ <span className="text-accent">ทุกวัน</span>
            </h2>
            <p className="font-body font-300 text-white/45 text-sm leading-relaxed max-w-xl">
              สนใจบริการหรือมีคำถาม ติดต่อทีมงานของเราได้เลย เราพร้อมให้คำปรึกษาและตอบทุกข้อสงสัย
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">

            {/* Company card */}
            <div className="p-7 border border-accent/15 bg-accent/5">
              <p className="text-[10px] font-body text-accent/50 tracking-[0.25em] uppercase mb-2">บริษัท</p>
              <h3 className="font-display font-600 text-xl text-white leading-snug mb-1">UTIS CO., LTD</h3>
              <p className="font-body font-300 text-white/35 text-xs tracking-widest uppercase">
                Universal Telecommunication &amp; Information Service
              </p>
            </div>

            {/* Contact items */}
            <div className="flex flex-col gap-5">
              {/* Address & Phone */}
              {info.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 border border-accent/25 bg-accent/8 flex items-center justify-center flex-shrink-0 text-accent/70">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-body text-white/30 uppercase tracking-widest mb-0.5">{item.label}</p>
                    <p className="font-body text-white/65 text-sm leading-relaxed">{item.value}</p>
                  </div>
                </div>
              ))}

              {/* Line ID + QR */}
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 border border-accent/25 bg-accent/8 flex items-center justify-center flex-shrink-0 text-accent/70">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="2" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M8 5.5C5.5 5.5 3.5 7 3.5 8.8c0 1.5 1.3 2.8 3.1 3.2l.4 1 1.2-.8c.2 0 .5.1.8.1 2.5 0 4.5-1.5 4.5-3.4C13.5 7 11.5 5.5 8 5.5z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-body text-white/30 uppercase tracking-widest mb-0.5">Line ID</p>
                  <div className="flex items-center gap-3">
                    <p className="font-body text-white/65 text-sm">@utis</p>
                    <button
                      onClick={() => setShowQR(!showQR)}
                      className="text-[10px] font-body tracking-widest uppercase text-accent/60 hover:text-accent border border-accent/25 px-2 py-0.5 transition-colors duration-200"
                    >
                      {showQR ? "ซ่อน QR" : "ดู QR"}
                    </button>
                  </div>

                  {/* QR Code */}
                  {showQR && (
                    <div className="mt-3 inline-block border border-accent/20 bg-white p-2">
                      <img
                        src="/line-qr.png"
                        alt="Line QR Code"
                        className="w-32 h-32 object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Social media */}
              <div className="flex items-center gap-3 pt-1">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 border border-accent/25 bg-accent/8 flex items-center justify-center text-accent/60 hover:text-accent hover:border-accent/50 transition-all duration-200"
                    title={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
                <span className="font-body text-[10px] text-white/25 uppercase tracking-widest">Social Media</span>
              </div>
            </div>
          </div>

          {/* Map link */}
          <div className="mt-10 pt-8 border-t border-white/5">
            <a
              href="https://maps.google.com/?q=520+Thammanoonvithi+Rd,+Hat+Yai,+Songkhla"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent/50 hover:text-accent text-xs font-body tracking-widest uppercase transition-colors duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1C4 1 1 3.5 1 6.5c0 3.5 6 7.5 6 7.5s6-4 6-7.5C13 3.5 10 1 7 1z" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="7" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              ดูแผนที่ Google Maps
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}