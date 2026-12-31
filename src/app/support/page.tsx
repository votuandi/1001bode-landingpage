import type { Metadata } from "next";
import { SupportClient } from "@/components/SupportClient";

export const metadata: Metadata = {
  title: "Hỗ trợ (Support)",
  description:
    "Trang hỗ trợ chính thức cho ứng dụng 1001 bộ đề: hướng dẫn sử dụng, câu hỏi thường gặp (FAQ) và thông tin liên hệ hỗ trợ kỹ thuật.",
};

export default function SupportPage() {
  return <SupportClient />;
}
