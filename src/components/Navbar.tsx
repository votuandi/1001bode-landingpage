"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { href: "/#tinh-nang", label: "Tính năng" },
  { href: "/#quy-trinh", label: "Quy trình" },
  { href: "/support", label: "Hỗ trợ" },
  { href: "/dieu-khoan-su-dung", label: "Điều khoản" },
  { href: "/chinh-sach-quyen-rieng-tu", label: "Quyền riêng tư" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-[3px] border-brand-ink bg-white/95 backdrop-blur-md">
      {/* Top Announcement Banner */}
      <div className="bg-brand-blue text-white border-b-[2px] border-brand-ink px-4 py-2 text-center text-xs sm:text-sm font-semibold">
        <span className="inline-flex items-center gap-2 flex-wrap justify-center">
          <span className="rounded-full bg-brand-yellow text-brand-ink px-2.5 py-0.5 text-xs font-extrabold border-2 border-brand-ink">
            MỚI
          </span>
          <span>
            1001 bộ đề v1.0 đã có tính năng{" "}
            <strong className="text-brand-yellow">
              Tạo đề theo đúng ma trận (ba-rem)
            </strong>{" "}
            · Chạy hoàn toàn offline!
          </span>
        </span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="h-11 w-11 overflow-hidden rounded-2xl border-[3px] border-brand-ink shadow-cartoon-sm transition-transform group-hover:-rotate-6">
            <img
              src="/images/app-icon.png"
              alt="1001 bộ đề"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-extrabold tracking-tight text-brand-ink">
              1001 bộ đề
            </div>
            <div className="text-xs font-semibold text-brand-blue">
              Dành cho quý thầy cô
            </div>
          </div>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href !== "/#tinh-nang" &&
              item.href !== "/#quy-trinh" &&
              pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${
                  active
                    ? "bg-brand-yellowSoft text-brand-ink border-2 border-brand-ink"
                    : "text-brand-ink/80 hover:bg-brand-blueTint hover:text-brand-blue"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/#tai-ung-dung"
            className="cartoon-btn-yellow !px-4 !py-2.5 text-sm"
          >
            <Download className="h-4 w-4" />
            Tải ứng dụng
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Mở menu điều hướng"
          className="md:hidden rounded-xl border-[3px] border-brand-ink bg-brand-yellowSoft p-2 text-brand-ink shadow-cartoon-sm"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t-[3px] border-brand-ink bg-white md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border-2 border-transparent px-3 py-2.5 text-base font-bold text-brand-ink hover:border-brand-ink hover:bg-brand-blueTint"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#tai-ung-dung"
                onClick={() => setOpen(false)}
                className="cartoon-btn-yellow mt-2 w-full text-sm"
              >
                <Download className="h-4 w-4" />
                Tải ứng dụng ngay
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
