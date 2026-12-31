import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "1001 bộ đề — Soạn đề, tạo ma trận, trộn mã & chấm camera cho thầy cô",
    template: "%s | 1001 bộ đề",
  },
  description:
    "Ứng dụng di động dành cho quý thầy cô THCS, THPT: soạn đề trắc nghiệm, tạo đề theo ma trận (ba-rem), trộn nhiều mã đề, xuất PDF kèm phiếu QR và chấm nhanh bằng camera — chạy hoàn toàn offline.",
  keywords: [
    "1001 bộ đề",
    "trộn đề trắc nghiệm",
    "chấm thi camera",
    "OMR",
    "tạo đề theo ma trận",
    "phiếu trả lời QR",
    "giáo viên",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="font-sans antialiased notebook-grid min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
