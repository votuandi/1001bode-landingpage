"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronDown,
  FileDown,
  Grid2x2Check,
  HardDriveDownload,
  LifeBuoy,
  Mail,
  MessageSquareHeart,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const GUIDES = [
  {
    icon: Grid2x2Check,
    title: "Soạn đề & tạo đề theo ma trận",
    desc: "Tạo câu hỏi 4 đáp án, dán nhanh nhiều câu một lúc hoặc gắn tag (môn, lớp, chương, mức độ) rồi dùng 'Rút theo ma trận' để tự động tạo đề đúng ba-rem.",
    bg: "bg-brand-yellowSoft",
  },
  {
    icon: FileDown,
    title: "Trộn mã đề & xuất PDF phiếu QR",
    desc: "Chọn số mã đề và bấm Trộn. Sau khi trộn bộ đề được khoá để đáp án luôn khớp. Chọn 'Gộp đề in' để in xen kẽ mã 101, 102, 103, 104 kèm phiếu trả lời có QR.",
    bg: "bg-brand-blueTint",
  },
  {
    icon: Camera,
    title: "Mẹo chấm phiếu bằng camera chính xác",
    desc: "Đặt phiếu trên mặt phẳng đủ sáng, giữ điện thoại song song mặt giấy để cả 4 ô vuông định vị ở 4 góc lọt vào khung. Phiếu tô mờ sẽ được đánh dấu 'Cần xem lại'.",
    bg: "bg-white",
  },
  {
    icon: HardDriveDownload,
    title: "Sao lưu & chuyển sang máy mới",
    desc: "Vào Cài đặt › Sao lưu & khôi phục để xuất tệp sao lưu hoặc bật sao lưu mã hoá lên Google Drive cá nhân. Hãy ghi nhớ mật khẩu mã hoá vì không ai có thể khôi phục nếu quên.",
    bg: "bg-brand-yellowSoft",
  },
];

const FAQS = [
  {
    q: "1001 bộ đề có cần kết nối mạng hay đăng nhập tài khoản không?",
    a: "Không. Toàn bộ tính năng soạn đề, tạo đề theo ma trận, trộn mã, xuất PDF và chấm camera OMR đều chạy hoàn toàn offline trên điện thoại của thầy cô, không cần tạo tài khoản.",
  },
  {
    q: "Vì sao bộ đề bị khoá sau khi trộn mã đề?",
    a: "Để đảm bảo bảng đáp án của các mã đề đã in luôn khớp tuyệt đối với phiếu trả lời của học sinh. Nếu thầy cô muốn chỉnh sửa câu hỏi để tạo đề mới, hãy bấm 'Nhân bản bộ đề'. Nếu phát hiện nhầm đáp án đúng sau khi đã in, thầy cô vẫn có thể sửa đáp án đúng và bấm chấm lại toàn bộ bài.",
  },
  {
    q: "Ứng dụng xử lý thế nào khi học sinh tô mờ hoặc tô 2 ô cùng một câu?",
    a: "1001 bộ đề không bao giờ đoán bừa. Những câu tô mờ, tẩy chưa sạch hoặc tô 2 ô sẽ được đánh dấu 'Cần xem lại' để thầy cô kiểm tra nhanh trực tiếp trên ảnh phiếu đã chụp và xác nhận lại.",
  },
  {
    q: "Gỡ ứng dụng có bị mất dữ liệu câu hỏi và bảng điểm không?",
    a: "Vì toàn bộ dữ liệu lưu trực tiếp trên máy thầy cô (không có máy chủ trung tâm), gỡ ứng dụng sẽ xoá dữ liệu trên máy. Trước khi gỡ hoặc đổi điện thoại, thầy cô hãy vào Cài đặt › Sao lưu & khôi phục để xuất tệp sao lưu hoặc sao lưu mã hoá lên Google Drive cá nhân.",
  },
  {
    q: "Dữ liệu học sinh (tên, SBD, điểm) có bị gửi ra ngoài không?",
    a: "Không. Chúng tôi không thu thập và không nhận được bất kỳ nội dung câu hỏi, số báo danh, điểm số hay ảnh phiếu nào của học sinh. Xem chi tiết tại trang Chính sách quyền riêng tư.",
  },
  {
    q: "Làm thế nào để gửi báo lỗi hoặc góp ý tính năng mới?",
    a: "Thầy cô có thể mở ứng dụng › Cài đặt › Gửi góp ý, hoặc gửi email trực tiếp về gopy@1001bode.vn kèm mô tả tình huống, dòng máy và phiên bản ứng dụng (hiện trong mục Cài đặt). Chúng tôi phản hồi trong vòng 1–2 ngày làm việc.",
  },
];

export function SupportClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Support Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="rounded-[2.25rem] border-[3px] border-brand-ink bg-brand-blue p-8 text-white shadow-cartoon-lg sm:p-10 polka-blue"
        >
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-brand-ink bg-brand-yellow px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-ink shadow-cartoon-sm">
            <LifeBuoy className="h-4 w-4" />
            Trung tâm hỗ trợ · App Support
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Hỗ trợ quý thầy cô sử dụng{" "}
            <span className="text-brand-yellow">1001 bộ đề</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-blue-100 sm:text-base">
            Trang hỗ trợ chính thức cho ứng dụng 1001 bộ đề trên iOS (App Store)
            và Android (Google Play). Tìm hướng dẫn nhanh, câu hỏi thường gặp
            hoặc liên hệ trực tiếp với đội ngũ phát triển.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href="mailto:gopy@1001bode.vn?subject=Ho%20tro%20ung%20dung%201001%20bo%20de"
              className="cartoon-btn-yellow text-sm sm:text-base"
            >
              <Mail className="h-5 w-5" />
              Gửi email: gopy@1001bode.vn
            </a>
            <Link
              href="/chinh-sach-quyen-rieng-tu"
              className="cartoon-btn-white text-sm sm:text-base"
            >
              <ShieldCheck className="h-5 w-5 text-brand-blue" />
              Chính sách quyền riêng tư
            </Link>
          </div>
        </motion.div>

        {/* Quick contact & system info strip */}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="cartoon-card p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-brand-ink bg-brand-yellow text-brand-ink">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-extrabold text-brand-ink">
              Email hỗ trợ chính thức
            </h2>
            <p className="mt-1 text-sm font-medium text-brand-muted">
              <a
                href="mailto:gopy@1001bode.vn"
                className="font-bold text-brand-blue underline"
              >
                gopy@1001bode.vn
              </a>
              <br />
              Phản hồi trong 24–48 giờ làm việc.
            </p>
          </div>

          <div className="cartoon-card p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-brand-ink bg-brand-blueSoft text-brand-blue">
              <Smartphone className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-extrabold text-brand-ink">
              Thiết bị hỗ trợ
            </h2>
            <p className="mt-1 text-sm font-medium text-brand-muted">
              iPhone &amp; iPad (iOS 14 trở lên) và điện thoại Android có camera
              tự động lấy nét.
            </p>
          </div>

          <div className="cartoon-card p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-brand-ink bg-brand-yellowSoft text-brand-ink">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-extrabold text-brand-ink">
              Góp ý trong ứng dụng
            </h2>
            <p className="mt-1 text-sm font-medium text-brand-muted">
              Mở <strong>Cài đặt › Gửi góp ý</strong> để đính kèm nhật ký kỹ
              thuật (không chứa dữ liệu học sinh).
            </p>
          </div>
        </div>

        {/* 4 Quick Guides */}
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold text-brand-ink sm:text-3xl">
            Hướng dẫn nhanh theo chủ đề
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {GUIDES.map((g) => {
              const Icon = g.icon;
              return (
                <div key={g.title} className={`cartoon-card-hover p-6 ${g.bg}`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-brand-ink bg-white text-brand-blue shadow-cartoon-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-brand-ink">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-brand-muted">
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold text-brand-ink sm:text-3xl">
            Câu hỏi thường gặp (FAQ)
          </h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="cartoon-card overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-base font-extrabold text-brand-ink">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border-2 border-brand-ink transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 bg-brand-yellow text-brand-ink"
                          : "bg-brand-blueTint text-brand-blue"
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t-2 border-brand-ink/15 bg-brand-paper"
                      >
                        <p className="px-6 py-4 text-sm font-medium leading-relaxed text-brand-muted">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Contact Box */}
        <div className="mt-14 rounded-3xl border-[3px] border-brand-ink bg-brand-yellow p-7 shadow-cartoon sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-extrabold text-brand-ink">
              Vẫn cần hỗ trợ thêm?
            </h3>
            <p className="mt-1 text-sm font-semibold text-brand-ink/80">
              Gửi email kèm ảnh chụp màn hình lỗi (không chứa tên học sinh) về
              hộp thư hỗ trợ.
            </p>
          </div>
          <a
            href="mailto:gopy@1001bode.vn?subject=Ho%20tro%201001%20bo%20de"
            className="cartoon-btn-blue mt-4 sm:mt-0 text-sm"
          >
            <Mail className="h-4 w-4" />
            Liên hệ ngay
          </a>
        </div>
      </div>
    </div>
  );
}
