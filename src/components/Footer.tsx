import Link from "next/link";
import { Mail, ShieldCheck, Smartphone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t-[3px] border-brand-ink bg-brand-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-2xl border-[3px] border-white shadow-[3px_3px_0px_#FFC72C]">
                <img
                  src="/images/app-icon.png"
                  alt="1001 bộ đề"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="text-xl font-extrabold text-white">
                  1001 bộ đề
                </div>
                <div className="text-sm font-semibold text-brand-yellow">
                  Trộn đề · In phiếu QR · Chấm camera
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100/85">
              Trợ lý kiểm tra trắc nghiệm trên điện thoại dành riêng cho quý
              thầy cô THCS, THPT. Dữ liệu lưu gọn trên máy, chạy hoàn toàn
              offline, không cần tài khoản.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-brand-yellow bg-brand-yellow/15 px-3 py-1 text-brand-yellow">
                <ShieldCheck className="h-4 w-4" />
                100% Offline &amp; Bảo mật
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-blue-400 bg-blue-500/20 px-3 py-1 text-blue-100">
                <Smartphone className="h-4 w-4" />
                iOS &amp; Android
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow">
              Điều hướng
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-blue-100/90">
              <li>
                <Link href="/" className="hover:text-brand-yellow">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/#tinh-nang" className="hover:text-brand-yellow">
                  Tính năng nổi bật
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-brand-yellow">
                  Trung tâm hỗ trợ (Support)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow">
              Pháp lý &amp; Liên hệ
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-blue-100/90">
              <li>
                <Link
                  href="/dieu-khoan-su-dung"
                  className="hover:text-brand-yellow"
                >
                  Điều khoản dịch vụ
                </Link>
              </li>
              <li>
                <Link
                  href="/chinh-sach-quyen-rieng-tu"
                  className="hover:text-brand-yellow"
                >
                  Chính sách quyền riêng tư
                </Link>
              </li>
              <li>
                <a
                  href="mailto:gopy@1001bode.vn"
                  className="inline-flex items-center gap-1.5 text-brand-yellow hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  gopy@1001bode.vn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-200/75 sm:flex-row">
          <p>© 2026 Vo Tuan Di · 1001 bộ đề. Bảo lưu mọi quyền.</p>
          <p>Thiết kế cho môi trường giáo dục Việt Nam.</p>
        </div>
      </div>
    </footer>
  );
}
