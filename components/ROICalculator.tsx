"use client";

import { useState } from "react";

const bizTypes = [
  { value: "restaurant", label: "ร้านอาหาร / คาเฟ่" },
  { value: "hotel",      label: "โรงแรม" },
  { value: "school",     label: "โรงเรียน" },
  { value: "factory",    label: "โรงงาน" },
  { value: "hospital",   label: "โรงพยาบาล" },
  { value: "office",     label: "สำนักงาน" },
];

// Constants (real data)
const KEEEN_BOTTLE_PRICE = 1884;   // บาท / 5 ลิตร
const KEEEN_LITERS_PER_BOTTLE = 5;
const KEEEN_SQM_PER_LITER = 100;   // 1 ลิตร ผสมน้ำ 100 ลิตร ใช้ 1 ตร.ม.
const BIOZYME_100G_PRICE = 375;    // บาท / 100 กรัม
const BIOZYME_MONTHLY_GRAMS = 400; // กรัม/เดือน ขั้นต่ำ
const PUDU_MONTHLY = 6500;         // บาท/เดือน
const LABOR_SAVE_RATE = 0.35;
const CHEMICAL_SAVE_RATE = 0.60;
const PIPE_SAVE_RATE = 0.65;

function fmt(n: number) {
  return Math.abs(Math.round(n)).toLocaleString("th-TH");
}

function SliderRow({
  label, value, min, max, step, unit, onChange,
}: {
  label: string; value: number; min: number; max: number;
  step: number; unit: string; onChange: (v: number) => void;
}) {
  return (
    <div className="mb-7">
      <div className="flex justify-between items-baseline mb-3">
        <span className="font-body text-base text-white/65">{label}</span>
        <span className="font-display font-700 text-lg text-white tabular-nums">
          {value.toLocaleString("th-TH")}
          <span className="text-white/40 text-sm font-300 ml-1.5">{unit}</span>
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-accent"
        style={{ height: "6px" }}
      />
    </div>
  );
}

export default function ROICalculator() {
  const [biz, setBiz]           = useState("restaurant");
  const [workers, setWorkers]   = useState(5);
  const [salary, setSalary]     = useState(12000);
  const [pipe, setPipe]         = useState(3000);
  const [chemical, setChemical] = useState(5000);
  const [area, setArea]         = useState(500);
  const [usePudu, setUsePudu]   = useState(true);

  // คำนวณต้นทุน KEEEN ตามพื้นที่จริง
  const keeenLitersNeeded = area / KEEEN_SQM_PER_LITER;
  const keeenBottlesNeeded = keeenLitersNeeded / KEEEN_LITERS_PER_BOTTLE;
  const keeenMonthlyCost = Math.round(keeenBottlesNeeded * KEEEN_BOTTLE_PRICE);

  // คำนวณต้นทุน Biozyme ต่อเดือน
  const biozymeMonthlyCost = Math.round((BIOZYME_MONTHLY_GRAMS / 100) * BIOZYME_100G_PRICE);

  // ค่า PUDU ถ้าเลือกใช้
  const puduCost = usePudu ? PUDU_MONTHLY : 0;

  // รวมค่าผลิตภัณฑ์ UTIS
  const utisTotalCost = keeenMonthlyCost + biozymeMonthlyCost + puduCost;

  // ประหยัดได้
  const saveLabor   = Math.round(workers * salary * LABOR_SAVE_RATE);
  const saveChem    = Math.round(chemical * CHEMICAL_SAVE_RATE);
  const savePipe    = Math.round(pipe * PIPE_SAVE_RATE);
  const totalSaving = saveLabor + saveChem + savePipe;

  const netSave    = totalSaving - utisTotalCost;
  const yearlySave = netSave * 12;
  const payback    = netSave > 0 ? Math.ceil(utisTotalCost / netSave) : null;

  return (
    <section id="roi" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,198,255,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-4">ROI Calculator</p>
          <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-4">
            ประเมินผลตอบแทน
          </h2>
          <p className="font-body font-300 text-white/55 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            คำนวณการประหยัดค่าใช้จ่ายจากการใช้ระบบทำความสะอาดครบวงจร UTIS
          </p>
        </div>

        {/* Inputs */}
        <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-5">ข้อมูลธุรกิจของคุณ</p>
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-8">
            <div className="mb-7">
              <label className="font-body text-base text-white/65 block mb-3">ประเภทธุรกิจ</label>
              <select
                value={biz}
                onChange={e => setBiz(e.target.value)}
                className="w-full border border-white/15 text-white font-body text-base px-4 py-3.5 rounded-lg focus:outline-none focus:border-accent/60 transition-colors"
                style={{ background: "rgba(9,20,40,0.95)" }}
              >
                {bizTypes.map(b => (
                  <option key={b.value} value={b.value} className="bg-[#091428]">{b.label}</option>
                ))}
              </select>
            </div>
            <SliderRow label="จำนวนพนักงานทำความสะอาด" value={workers} min={1} max={30} step={1} unit="คน" onChange={setWorkers} />
            <SliderRow label="เงินเดือนเฉลี่ยต่อคน" value={salary} min={8000} max={25000} step={500} unit="บาท/เดือน" onChange={setSalary} />
          </div>

          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-8">
            <SliderRow label="ค่าซ่อมท่อ / ดูดไขมัน" value={pipe} min={0} max={20000} step={500} unit="บาท/เดือน" onChange={setPipe} />
            <SliderRow label="ค่าน้ำยาทำความสะอาดปัจจุบัน" value={chemical} min={500} max={30000} step={500} unit="บาท/เดือน" onChange={setChemical} />
            <SliderRow label="ขนาดพื้นที่" value={area} min={50} max={5000} step={50} unit="ตร.ม." onChange={setArea} />
          </div>
        </div>

        {/* PUDU toggle */}
        <div className="flex items-center gap-4 mb-10 p-5 bg-white/[0.04] border border-white/10 rounded-xl">
          <button
            onClick={() => setUsePudu(!usePudu)}
            className={`w-12 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${usePudu ? "bg-accent" : "bg-white/20"}`}
          >
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200 ${usePudu ? "left-7" : "left-1"}`} />
          </button>
          <div>
            <p className="font-body text-base text-white">รวม PUDU SH1 หุ่นยนต์ทำความสะอาด</p>
            <p className="font-body text-sm text-white/45">ค่าเช่า ฿6,500/เดือน — ช่วยลดแรงงานได้เพิ่มเติม</p>
          </div>
        </div>

        {/* Metrics */}
        <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-5">ผลลัพธ์ที่คาดได้</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "ประหยัดต่อเดือน",        value: `${netSave >= 0 ? "฿" : "-฿"}${fmt(netSave)}`,        color: netSave >= 0 ? "text-emerald-400" : "text-red-400" },
            { label: "ประหยัดต่อปี",            value: `${yearlySave >= 0 ? "฿" : "-฿"}${fmt(yearlySave)}`,  color: yearlySave >= 0 ? "text-emerald-400" : "text-red-400" },
            { label: "ค่าใช้จ่าย UTIS/เดือน",  value: `฿${fmt(utisTotalCost)}`,                              color: "text-accent" },
            { label: "คืนทุนภายใน",             value: payback ? `${payback} เดือน` : "—",                   color: "text-white" },
          ].map((m, i) => (
            <div key={i} className="bg-white/[0.05] border border-white/10 rounded-xl p-6">
              <p className="font-body text-sm text-white/50 mb-3 leading-snug">{m.label}</p>
              <p className={`font-display font-700 text-2xl md:text-3xl leading-none tabular-nums ${m.color}`}>{m.value}</p>
            </div>
          ))}
        </div>

        {/* Breakdown */}
        <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-5">รายละเอียดการประหยัด</p>
        <div className="bg-white/[0.04] border border-white/10 rounded-xl overflow-hidden mb-5">
          {[
            { name: "ลดแรงงานทำความสะอาด (35%)",   amount: saveLabor, color: "text-emerald-400", sign: "+" },
            { name: "ลดค่าน้ำยา / สารเคมี (60%)",  amount: saveChem,  color: "text-emerald-400", sign: "+" },
            { name: "ลดค่าซ่อมท่อ / ดูดไขมัน (65%)", amount: savePipe, color: "text-emerald-400", sign: "+" },
          ].map((row, i) => (
            <div key={i} className="flex items-center justify-between px-7 py-5 border-b border-white/8">
              <span className="font-body text-base text-white/60">{row.name}</span>
              <span className="font-display font-700 text-xl tabular-nums text-emerald-400">
                +฿{fmt(row.amount)}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between px-7 py-4 border-b border-white/8 bg-emerald-400/5">
            <span className="font-body text-base text-white/70">รวมประหยัดได้</span>
            <span className="font-display font-700 text-xl tabular-nums text-emerald-400">฿{fmt(totalSaving)}</span>
          </div>
        </div>

        <p className="text-accent text-xs font-body tracking-[0.3em] uppercase mb-5">ค่าใช้จ่ายผลิตภัณฑ์ UTIS</p>
        <div className="bg-white/[0.04] border border-white/10 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-7 py-5 border-b border-white/8">
            <div>
              <span className="font-body text-base text-white/60">KEEEN FOG</span>
              <span className="font-body text-xs text-white/35 ml-2">({keeenLitersNeeded.toFixed(1)} ลิตร/เดือน สำหรับ {area} ตร.ม.)</span>
            </div>
            <span className="font-display font-700 text-xl tabular-nums text-red-400">−฿{fmt(keeenMonthlyCost)}</span>
          </div>
          <div className="flex items-center justify-between px-7 py-5 border-b border-white/8">
            <div>
              <span className="font-body text-base text-white/60">Biozyme</span>
              <span className="font-body text-xs text-white/35 ml-2">({BIOZYME_MONTHLY_GRAMS}g/เดือน)</span>
            </div>
            <span className="font-display font-700 text-xl tabular-nums text-red-400">−฿{fmt(biozymeMonthlyCost)}</span>
          </div>
          {usePudu && (
            <div className="flex items-center justify-between px-7 py-5 border-b border-white/8">
              <div>
                <span className="font-body text-base text-white/60">PUDU SH1</span>
                <span className="font-body text-xs text-white/35 ml-2">(ค่าเช่า/เดือน)</span>
              </div>
              <span className="font-display font-700 text-xl tabular-nums text-red-400">−฿{fmt(PUDU_MONTHLY)}</span>
            </div>
          )}
          <div className="flex items-center justify-between px-7 py-6 bg-white/[0.05]">
            <span className="font-body font-600 text-lg text-white">ประหยัดสุทธิต่อเดือน</span>
            <span className={`font-display font-700 text-3xl tabular-nums ${netSave >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {netSave < 0 ? "−" : ""}฿{fmt(netSave)}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}