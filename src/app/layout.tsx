import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "บันทึกการฝึกงาน",
    template: "%s | บันทึกการฝึกงาน",
  },
  description: "พอร์ตสรุปงานฝึกงานและกรณีศึกษาเว็บไซต์องค์กร",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
