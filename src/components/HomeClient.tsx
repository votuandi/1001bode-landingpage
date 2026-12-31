"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  FileDown,
  Grid2x2Check,
  HelpCircle,
  Lock,
  PencilLine,
  Shuffle,
  ShieldCheck,
  Sparkles,
  Tags,
  WifiOff,
  ArrowRight,
  Download,
} from "lucide-react";

const HERO_BULLETS = [
  "Soạn đề kiểm tra ngay trên điện thoại",
  "Trộn nhiều mã đề, tự động khóa đáp án",
  "Xuất PDF đề & phiếu trả lời có mã QR",
  "Lưu trữ câu hỏi, tạo đề theo ma trận (ba-rem)",
  "Chạy hoàn toàn offline, bảo mật dữ liệu",
];

const FEATURES = [
  {
    id: "soan-de",
    badge: "01 · SOẠN ĐỀ NHANH",
    title: "Soạn đề trắc nghiệm ngay trên điện thoại",
    desc: "Tạo câu hỏi 4 đáp án có hình minh hoạ, hoặc dán hàng loạt nhiều câu từ văn bản có sẵn chỉ trong vài giây.",
    points: [
      "Hỗ trợ dán nhanh nhiều câu một lúc",
      "Khoá thứ tự đáp án cho câu đặc biệt (Cả A và B...)",
      "Chèn hình minh hoạ trực tiếp từ camera hoặc thư viện",
    ],
    image: "/images/screen-soan-de.png",
    bgClass: "bg-white",
    badgeClass: "bg-brand-blueSoft text-brand-blue",
    icon: PencilLine,
  },
  {
    id: "ma-tran",
    badge: "02 · MA TRẬN (BA-REM)",
    title: "Tạo đề từ kho theo đúng ma trận (ba-rem)",
    desc: "Lập từng dòng ma trận theo chương, môn, lớp, mức độ nhận thức và số lượng câu. Ứng dụng tự rút đề không trùng lặp và cho phép đổi từng câu một chạm.",
    points: [
      "Tự kiểm tra số câu hợp lệ có sẵn trong kho",
      "Xem trước toàn bộ câu đã rút và bấm Đổi câu ngay",
      "Lưu lại mẫu ma trận để tái sử dụng cho kỳ thi sau",
    ],
    image: "/images/screen-ma-tran.png",
    bgClass: "bg-brand-yellowSoft",
    badgeClass: "bg-brand-yellow text-brand-ink",
    icon: Grid2x2Check,
  },
  {
    id: "tron-de",
    badge: "03 · TRỘN MÃ ĐỀ",
    title: "Trộn nhiều mã đề & tự động khóa đáp án",
    desc: "Đảo thứ tự câu hỏi và đáp án thành 4, 8 hay nhiều mã đề tuỳ ý. Sau khi trộn, bộ đề tự động khoá để bảng đáp án luôn khớp 100%.",
    points: [
      "Đánh giá tỷ lệ trùng đáp án giữa các mã đề",
      "Mỗi mã đề lưu sẵn thứ tự câu và bảng đáp án riêng",
      "Muốn sửa lại đề? Nhân bản bộ đề chỉ với một chạm",
    ],
    image: "/images/screen-tron-de.png",
    bgClass: "bg-brand-blueTint",
    badgeClass: "bg-brand-blue text-white",
    icon: Shuffle,
  },
  {
    id: "xuat-pdf",
    badge: "04 · IN ĐỀ & PHIẾU QR",
    title: "Xuất PDF sắc nét kèm phiếu trả lời có QR",
    desc: "Tạo tệp PDF chuẩn khổ giấy in với font tiếng Việt rõ đẹp. Hỗ trợ gộp đề xen kẽ mã (101, 102, 103, 104...) để học sinh ngồi cạnh luôn khác mã đề.",
    points: [
      "Tuỳ chọn gộp đề xen kẽ mã hoặc xuất từng mã riêng",
      "Phiếu trả lời có sẵn mã QR nhận diện mã đề tự động",
      "Xuất kèm bảng đáp án tổng hợp cho giáo viên",
    ],
    image: "/images/screen-xuat-pdf.png",
    bgClass: "bg-white",
    badgeClass: "bg-brand-blueSoft text-brand-blue",
    icon: FileDown,
  },
  {
    id: "cham-camera",
    badge: "05 · CHẤM CAMERA OMR",
    title: "Chấm phiếu bằng camera, trả điểm tức thì",
    desc: "Đưa camera vào phiếu trả lời, ứng dụng tự đọc mã đề, số báo danh và chấm điểm ngay lập tức. Không bao giờ đoán bừa khi học sinh tô mờ.",
    points: [
      "Chấm liên tiếp nhiều phiếu cực nhanh",
      "Tự động đánh dấu 'Cần xem lại' khi tô mờ hoặc tô 2 ô",
      "Đổi đáp án đúng và chấm lại toàn bộ lớp chỉ 1 bấm",
    ],
    image: "/images/screen-cham-camera.png",
    bgClass: "bg-brand-yellowSoft",
    badgeClass: "bg-brand-yellow text-brand-ink",
    icon: Camera,
  },
  {
    id: "kho-cau-hoi",
    badge: "06 · KHO CÂU HỎI & BẢNG ĐIỂM",
    title: "Kho câu hỏi theo tag & thống kê điểm rõ ràng",
    desc: "Lưu trữ câu hỏi lâu dài theo môn, lớp, chương và mức độ. Xem thống kê điểm cao nhất, thấp nhất, trung bình và xuất Excel nhanh chóng.",
    points: [
      "Lọc, tìm kiếm và nhóm câu hỏi thông minh theo tag",
      "Quản lý bảng điểm, sửa tay bài cần xem lại dễ dàng",
      "Sao lưu mã hoá tuỳ chọn, không lo mất dữ liệu",
    ],
    image: "/images/screen-ket-qua.png",
    bgClass: "bg-brand-blueTint",
    badgeClass: "bg-brand-blue text-white",
    icon: Tags,
  },
];

const STEPS = [
  {
    num: "1",
    title: "Soạn hoặc rút theo ma trận",
    desc: "Nhập câu hỏi mới, dán nhanh từ văn bản hoặc rút tự động từ kho theo đúng ba-rem.",
    color: "bg-brand-yellow",
  },
  {
    num: "2",
    title: "Trộn nhiều mã đề",
    desc: "Chọn số mã đề, đảo câu & đáp án. Bộ đề tự khoá để đáp án luôn chính xác tuyệt đối.",
    color: "bg-white",
  },
  {
    num: "3",
    title: "Xuất PDF & in phiếu QR",
    desc: "Xuất PDF xen kẽ mã đề kèm phiếu trả lời có mã QR, chia sẻ hoặc in trực tiếp.",
    color: "bg-brand-yellow",
  },
  {
    num: "4",
    title: "Soi camera & có điểm ngay",
    desc: "Chấm liên tiếp cả lớp chỉ trong vài phút, rà soát bài cần xem lại và xuất Excel.",
    color: "bg-white",
  },
];

const popIn = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 220, damping: 20 },
  },
};

export function HomeClient() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-14">
        {/* Decorative floating cartoon shapes */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-6, -2, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-6 top-16 hidden h-14 w-14 rounded-2xl border-[3px] border-brand-ink bg-brand-yellow shadow-cartoon-sm xl:flex items-center justify-center text-2xl"
          aria-hidden="true"
        >
          ✏️
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [8, 14, 8] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-10 top-24 hidden h-14 w-14 rounded-full border-[3px] border-brand-ink bg-brand-blue text-white shadow-cartoon-sm xl:flex items-center justify-center text-2xl"
          aria-hidden="true"
        >
          ★
        </motion.div>

        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border-[3px] border-brand-ink bg-brand-yellow px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-brand-ink shadow-cartoon-sm">
              <Sparkles className="h-4 w-4" />
              Dành cho quý thầy cô THCS · THPT
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-brand-ink sm:text-5xl lg:text-[3.4rem]">
              Trộn đề, tạo ma trận &amp;{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-brand-blue">
                  chấm nhanh bằng camera
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 -z-0 h-4 w-full -rotate-1 rounded-md bg-brand-yellow/80"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-brand-muted sm:text-lg">
              Làm trọn một bài kiểm tra trắc nghiệm ngay trên điện thoại — gọn
              gàng, chính xác, không cần máy tính cồng kềnh và chạy hoàn toàn
              offline.
            </p>

            {/* 5 highlight ticks */}
            <ul className="mt-6 space-y-2.5">
              {HERO_BULLETS.map((text, idx) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06 }}
                  className="flex items-start gap-3 text-sm sm:text-base font-bold text-brand-ink"
                >
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-yellow text-brand-ink">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <span>{text}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#tai-ung-dung" className="cartoon-btn-blue text-base">
                <Download className="h-5 w-5" />
                Tải ứng dụng miễn phí
              </a>
              <Link href="/support" className="cartoon-btn-white text-base">
                <HelpCircle className="h-5 w-5 text-brand-blue" />
                Hướng dẫn &amp; Hỗ trợ
              </Link>
            </div>
          </motion.div>

          {/* Right 3D Cartoon Phone Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 20 }}
            className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5"
          >
            {/* Background blob card */}
            <div className="relative w-full rounded-[2.5rem] border-[3px] border-brand-ink bg-brand-blue p-6 shadow-cartoon-lg polka-blue">
              {/* Floating Score Sticker */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-4 -top-5 z-20 rounded-2xl border-[3px] border-brand-ink bg-brand-yellow px-4 py-2.5 shadow-cartoon-sm sm:-left-7"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-ink/75">
                  Chấm tức thì
                </div>
                <div className="text-2xl font-extrabold leading-none text-brand-ink">
                  8,5<span className="text-sm font-bold">/10</span>
                </div>
              </motion.div>

              {/* Floating Offline Sticker */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4.0,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -right-3 z-20 flex items-center gap-2 rounded-2xl border-[3px] border-brand-ink bg-white px-4 py-2.5 shadow-cartoon-sm sm:-right-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-blueSoft text-brand-blue">
                  <WifiOff className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-extrabold text-brand-ink">
                    100% Offline
                  </div>
                  <div className="text-[11px] font-semibold text-brand-muted">
                    Không cần tài khoản
                  </div>
                </div>
              </motion.div>

              {/* Phone frame */}
              <div className="mx-auto max-w-[270px] overflow-hidden rounded-[2rem] border-[4px] border-brand-ink bg-brand-ink p-2 shadow-cartoon">
                <div className="overflow-hidden rounded-[1.5rem] bg-white">
                  <img
                    src="/images/screen-cham-camera.png"
                    alt="Chấm phiếu trả lời bằng camera trên 1001 bộ đề"
                    className="h-auto w-full block"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BANNER SHOWCASE SECTION */}
      <section className="px-4 py-8 sm:px-6">
        <motion.div
          variants={popIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-[3px] border-brand-ink bg-brand-yellow p-4 shadow-cartoon-lg sm:p-6 polka-yellow"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border-[3px] border-brand-ink bg-brand-blueDark shadow-cartoon">
              <img
                src="/images/banner-search.png"
                alt="Banner giới thiệu ứng dụng 1001 bộ đề"
                className="h-auto w-full block"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-brand-ink bg-white px-3.5 py-1 text-xs font-extrabold uppercase text-brand-blue">
                Trợ lý phòng thi gọn nhẹ
              </div>
              <h2 className="text-2xl font-extrabold leading-tight text-brand-ink sm:text-3xl">
                Một ứng dụng duy nhất cho cả kỳ kiểm tra
              </h2>
              <p className="text-sm font-medium leading-relaxed text-brand-ink/85 sm:text-base">
                Không cần cài phần mềm rắc rối trên máy tính hay mua máy quét đắt
                tiền. Thầy cô chỉ cần chiếc điện thoại quen thuộc để soạn đề,
                rút đề theo ba-rem, in phiếu QR và chấm điểm cả lớp.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl border-[3px] border-brand-ink bg-white p-3 text-center shadow-cartoon-sm">
                  <div className="text-xl font-extrabold text-brand-blue">
                    100%
                  </div>
                  <div className="text-[11px] font-bold text-brand-muted">
                    Offline
                  </div>
                </div>
                <div className="rounded-2xl border-[3px] border-brand-ink bg-white p-3 text-center shadow-cartoon-sm">
                  <div className="text-xl font-extrabold text-brand-blue">
                    0đ
                  </div>
                  <div className="text-[11px] font-bold text-brand-muted">
                    Máy quét
                  </div>
                </div>
                <div className="rounded-2xl border-[3px] border-brand-ink bg-white p-3 text-center shadow-cartoon-sm">
                  <div className="text-xl font-extrabold text-brand-blue">
                    4 bước
                  </div>
                  <div className="text-[11px] font-bold text-brand-muted">
                    Trọn quy trình
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section id="tinh-nang" className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border-[3px] border-brand-ink bg-brand-blueSoft px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-blue shadow-cartoon-sm">
              Tính năng cốt lõi
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Mọi công cụ thầy cô cần — gói gọn trong túi áo
            </h2>
            <p className="mt-3 text-base font-medium text-brand-muted">
              Thiết kế chữ to, dễ đọc, thao tác một chạm tối ưu cho công việc
              giảng dạy hằng ngày tại trường THCS &amp; THPT.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.article
                  key={feat.id}
                  variants={popIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: (idx % 2) * 0.08 }}
                  className={`cartoon-card-hover flex flex-col justify-between overflow-hidden p-6 sm:p-7 ${feat.bgClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 border-brand-ink px-3 py-1 text-xs font-extrabold ${feat.badgeClass}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {feat.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold leading-snug text-brand-ink sm:text-2xl">
                      {feat.title}
                    </h3>
                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-brand-muted">
                      {feat.desc}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {feat.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink"
                        >
                          <span className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-brand-blue ring-2 ring-brand-ink" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mini phone preview */}
                  <div className="mt-6 flex justify-center rounded-2xl border-[3px] border-brand-ink bg-brand-blue/10 px-4 pt-5 overflow-hidden">
                    <div className="w-56 overflow-hidden rounded-t-[1.7rem] border-x-[4px] border-t-[4px] border-brand-ink bg-brand-ink px-1.5 pt-1.5 shadow-cartoon">
                      <div className="overflow-hidden rounded-t-[1.3rem] bg-white max-h-64">
                        <img
                          src={feat.image}
                          alt={feat.title}
                          className="h-auto w-full block"
                        />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-STEP SCHOOL WORKFLOW */}
      <section
        id="quy-trinh"
        className="border-y-[3px] border-brand-ink bg-brand-blue px-4 py-16 text-white sm:px-6 polka-blue"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border-[3px] border-brand-ink bg-brand-yellow px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-ink shadow-cartoon-sm">
              Nhanh gọn 4 bước
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Từ lúc soạn đề đến lúc có bảng điểm
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                variants={popIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-3xl border-[3px] border-brand-ink p-6 text-brand-ink shadow-cartoon ${step.color}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-brand-ink bg-brand-blue text-xl font-extrabold text-white shadow-cartoon-sm">
                  {step.num}
                </div>
                <h3 className="mt-4 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-brand-ink/80">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY & DOWNLOAD CTA */}
      <section id="tai-ung-dung" className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div
          variants={popIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-5xl rounded-[2.25rem] border-[3px] border-brand-ink bg-white p-8 shadow-cartoon-lg sm:p-12"
        >
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-brand-ink bg-brand-blueTint px-3.5 py-1 text-xs font-extrabold text-brand-blue">
                <ShieldCheck className="h-4 w-4" />
                Cam kết bảo mật học đường
              </div>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-brand-ink sm:text-4xl">
                Dữ liệu nằm gọn trên máy thầy cô — sẵn sàng dùng ngay!
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-brand-muted">
                Không quảng cáo, không thu thập thông tin học sinh, không yêu
                cầu đăng nhập. Toàn bộ ngân hàng câu hỏi, đề thi và điểm số chỉ
                thuộc về thầy cô.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href="mailto:gopy@1001bode.vn?subject=Dang%20ky%20trai%20nghiem%20TestFlight%201001%20bo%20de"
                  className="cartoon-btn-yellow text-base"
                >
                  <Download className="h-5 w-5" />
                  Tải trên App Store / TestFlight
                </a>
                <Link href="/support" className="cartoon-btn-white text-base">
                  Cần hỗ trợ cài đặt?
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col items-center justify-center rounded-3xl border-[3px] border-brand-ink bg-brand-blueTint p-6 text-center shadow-cartoon">
              <div className="h-24 w-24 overflow-hidden rounded-3xl border-[3px] border-brand-ink shadow-cartoon-sm">
                <img
                  src="/images/app-icon.png"
                  alt="Icon 1001 bộ đề"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 text-lg font-extrabold text-brand-ink">
                1001 bộ đề
              </div>
              <div className="text-xs font-bold text-brand-blue">
                Phiên bản 1.0.0 · iOS &amp; Android
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-brand-ink bg-white px-3 py-1 text-xs font-bold text-brand-ink">
                <Lock className="h-3.5 w-3.5 text-brand-blue" />
                Không cần đăng nhập
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
