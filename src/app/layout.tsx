import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "บันทึกการฝึกงาน",
    template: "%s | บันทึกการฝึกงาน",
  },
  description: "พอร์ตสรุปงานฝึกงานและกรณีศึกษาเว็บไซต์องค์กร",
  icons: {
    icon: {
      url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicons/internship-notebook.png`,
      type: "image/png",
      sizes: "64x64",
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
