import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UTIS – Universal Telecommunication & Information Service",
  description:
    "บริษัท ยูนิเวอร์แซล เทเลคอมมูนิเคชั่น แอนด์ อินฟอร์เมชั่น เซอร์วิส จำกัด ให้บริการด้านโทรคมนาคมและเทคโนโลยีสารสนเทศอย่างครบวงจร",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
