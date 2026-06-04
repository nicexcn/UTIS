export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/utis-logo.png" alt="UTIS" className="h-6 w-auto object-contain opacity-70" />
          <span className="font-display font-700 text-white tracking-widest text-sm">UTIS</span>
        </div>
        <p className="font-body font-300 text-white/25 text-xs text-center">
          © {year} บริษัท ยูนิเวอร์แซล เทเลคอมมูนิเคชั่น แอนด์ อินฟอร์เมชั่น เซอร์วิส จำกัด. All rights reserved.
        </p>
        <div className="flex gap-6">
          {[["บริการ", "services"], ["ผลิตภัณฑ์", "products"], ["ติดต่อ", "contact"]].map(([label, id]) => (
            <a key={id} href={`#${id}`} className="font-body text-xs text-white/25 hover:text-accent transition-colors">
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
