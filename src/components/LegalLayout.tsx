import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

interface LegalLayoutProps {
  badge: string;
  title: string;
  effectiveDate: string;
  developer: string;
  summary: string;
  children: React.ReactNode;
}

export function LegalLayout({
  badge,
  title,
  effectiveDate,
  developer,
  summary,
  children,
}: LegalLayoutProps) {
  return (
    <div className="px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-ink bg-white px-4 py-2 text-sm font-bold text-brand-ink shadow-cartoon-sm transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại trang chủ
        </Link>

        {/* Header Card */}
        <div className="mt-6 rounded-[2rem] border-[3px] border-brand-ink bg-brand-blue p-7 text-white shadow-cartoon-lg sm:p-10 polka-blue">
          <span className="inline-block rounded-full border-2 border-brand-ink bg-brand-yellow px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-ink">
            {badge}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm font-medium leading-relaxed text-blue-100 sm:text-base">
            {summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
            <span className="rounded-xl border-2 border-white/30 bg-white/10 px-3 py-1.5">
              Ngày hiệu lực: {effectiveDate}
            </span>
            <span className="rounded-xl border-2 border-white/30 bg-white/10 px-3 py-1.5">
              Nhà phát triển: {developer}
            </span>
            <a
              href="mailto:gopy@1001bode.vn"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-brand-yellow bg-brand-yellow/20 px-3 py-1.5 text-brand-yellow hover:bg-brand-yellow/30"
            >
              <Mail className="h-3.5 w-3.5" />
              gopy@1001bode.vn
            </a>
          </div>
        </div>

        {/* Document Body */}
        <article className="cartoon-card mt-8 p-6 sm:p-10 space-y-8 text-[15px] leading-relaxed text-brand-ink">
          {children}
        </article>
      </div>
    </div>
  );
}
