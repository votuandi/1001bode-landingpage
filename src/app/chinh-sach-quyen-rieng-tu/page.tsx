import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư",
  description:
    "Chính sách quyền riêng tư của ứng dụng 1001 bộ đề: dữ liệu lưu trên máy thầy cô, không thu thập dữ liệu học sinh, không quảng cáo.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      badge="Quyền riêng tư · Privacy Policy"
      title="Chính sách quyền riêng tư – 1001 bộ đề"
      effectiveDate="30/12/2026"
      developer="Vo Tuan Di (1001 bộ đề)"
      summary="1001 bộ đề là ứng dụng giúp giáo viên soạn đề trắc nghiệm, tạo đề theo ma trận, trộn mã đề, in phiếu trả lời và chấm phiếu bằng camera. Chính sách này giải thích ứng dụng làm gì với dữ liệu trên điện thoại của thầy cô."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          1. Dữ liệu lưu trên máy của thầy cô
        </h2>
        <p className="text-brand-ink/90">
          Mọi thứ thầy cô nhập hoặc chụp trong ứng dụng lưu trực tiếp trên điện
          thoại:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-brand-ink/90">
          <li>Câu hỏi, đáp án, ảnh minh hoạ, kho câu hỏi, ma trận và tag;</li>
          <li>Bộ đề, mã đề, bảng đáp án, tệp PDF đã xuất;</li>
          <li>Ảnh phiếu trả lời đã chụp, số báo danh, điểm và kết quả chấm;</li>
          <li>Cài đặt của ứng dụng.</li>
        </ul>
        <p className="text-brand-ink/90">
          Chúng tôi không có máy chủ. Ứng dụng không yêu cầu đăng nhập và chạy
          được khi không có mạng; chỉ tính năng tuỳ chọn &ldquo;Sao lưu lên
          Google Drive&rdquo; (mục 4) cần tài khoản Google. Chúng tôi không
          nhận, không xem và không lưu bản sao nào của những dữ liệu trên. Ứng
          dụng tắt sao lưu tự động của hệ điều hành (Google, iCloud) cho dữ liệu
          này; dữ liệu chỉ rời máy khi thầy cô tự xuất, chia sẻ hoặc tự bật sao
          lưu lên Google Drive (mục 4 và 5).
        </p>
        <p className="rounded-2xl border-2 border-brand-ink bg-brand-yellowSoft p-4 text-sm font-semibold">
          Gỡ ứng dụng sẽ xoá toàn bộ dữ liệu trên máy. Muốn giữ lại, hãy sao lưu
          trong <strong>Cài đặt</strong> trước khi gỡ. Bản sao lưu trên Google
          Drive không mất khi gỡ ứng dụng.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          2. Ứng dụng không thu thập dữ liệu học sinh
        </h2>
        <p className="text-brand-ink/90">
          Chúng tôi không thu thập và không nhận được thông tin của học sinh: họ
          tên trong danh sách lớp, số báo danh, điểm, bài làm hay ảnh phiếu trả
          lời nằm trên máy của thầy cô, và trong bản sao lưu đã mã hoá trên
          Google Drive của thầy cô nếu thầy cô bật. Ứng dụng không dùng quảng
          cáo, không dùng công cụ phân tích hành vi và không theo dõi người dùng
          giữa các ứng dụng.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          3. Báo lỗi tự động (Sentry)
        </h2>
        <p className="text-brand-ink/90">
          Để sửa lỗi làm ứng dụng bị thoát đột ngột, ứng dụng dùng dịch vụ báo
          lỗi <strong>Sentry</strong> (Functional Software, Inc.,{" "}
          <a
            href="https://sentry.io"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-brand-blue underline"
          >
            sentry.io
          </a>
          ). Khi ứng dụng gặp lỗi, một báo cáo kỹ thuật được gửi đi, chỉ gồm:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-brand-ink/90">
          <li>Loại lỗi và vị trí lỗi trong mã nguồn (stack trace);</li>
          <li>Kiểu máy, hệ điều hành và phiên bản ứng dụng;</li>
          <li>
            Trạng thái hệ thống lúc lỗi (ví dụ đang có mạng hay không, ứng dụng
            đang mở hay chạy nền).
          </li>
        </ul>
        <p className="text-brand-ink/90">
          Báo cáo <strong>không</strong> chứa nội dung câu hỏi, số báo danh,
          điểm, ảnh phiếu, ảnh chụp màn hình hay chữ trên màn hình; ứng dụng lọc
          bỏ các trường này trước khi gửi. Báo cáo không gắn với tên, email hay
          tài khoản nào. Báo cáo được Sentry lưu tối đa 30 ngày tại máy chủ
          Sentry rồi tự xoá.
        </p>
        <p className="text-brand-ink/90">
          Thầy cô có thể tắt bằng công tắc{" "}
          <strong>&ldquo;Gửi báo lỗi tự động&rdquo;</strong> trong{" "}
          <strong>Cài đặt › Hỗ trợ</strong>; khi tắt, ứng dụng không gửi gì
          nữa.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          4. Sao lưu lên Google Drive (tuỳ chọn, tắt mặc định)
        </h2>
        <p className="text-brand-ink/90">
          Thầy cô có thể đăng nhập Google để cất bản sao lưu trên Google Drive
          của chính mình. Khi chưa đăng nhập, ứng dụng không kết nối tới Google
          cho tính năng này.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-brand-ink/90">
          <li>
            <strong>Gửi gì, khi nào:</strong> khi thầy cô bấm &ldquo;Sao lưu
            ngay&rdquo;, ứng dụng gửi một bản sao của toàn bộ dữ liệu ở mục 1,
            gồm cả số báo danh, điểm, danh sách lớp và ảnh phiếu. Nếu thầy cô
            bật &ldquo;Tự động sao lưu&rdquo; (tắt mặc định), ứng dụng cũng gửi
            khi dữ liệu đã thay đổi lúc mở hoặc rời ứng dụng, chỉ qua Wi-Fi trừ
            khi thầy cô cho phép dữ liệu di động.
          </li>
          <li>
            <strong>Dùng trên nhiều máy:</strong> cạnh mỗi bản sao lưu có kiểu
            máy đã tạo, số bộ đề và số bài chấm, cũng được mã hoá, để ứng dụng
            báo cho thầy cô bản nào mới hơn. Ứng dụng chỉ thay dữ liệu trên máy
            khi thầy cô xác nhận, và giữ lại trên máy một bản dữ liệu trước khi
            thay.
          </li>
          <li>
            <strong>Mã hoá:</strong> bản sao lưu được mã hoá trên điện thoại
            bằng khoá tạo từ mật khẩu sao lưu do thầy cô đặt, trước khi gửi.
            Google và chúng tôi không có mật khẩu nên không đọc được nội dung.
            Quên mật khẩu thì không ai khôi phục được.
          </li>
          <li>
            <strong>Lưu ở đâu:</strong> vùng dữ liệu riêng của ứng dụng trong
            Google Drive của thầy cô. Ứng dụng chỉ xin quyền với vùng này và
            không đọc được tệp khác trong Drive. Google xử lý dữ liệu này theo{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-brand-blue underline"
            >
              chính sách của Google
            </a>
            .
          </li>
          <li>
            <strong>Thông tin tài khoản:</strong> ứng dụng nhận địa chỉ email và
            mã tài khoản Google để hiển thị và nối đúng tài khoản. Hai thông tin
            này và khoá mã hoá nằm trong kho bảo mật của điện thoại. Chúng tôi
            không nhận được các thông tin này.
          </li>
          <li>
            <strong>Dừng và xoá:</strong> &ldquo;Xoá mọi bản sao lưu trên
            Drive&rdquo; xoá các bản đã gửi. &ldquo;Đăng xuất&rdquo; xoá phiên
            đăng nhập và khoá trên máy; các bản trên Drive vẫn còn cho đến khi
            thầy cô xoá.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          5. Dữ liệu chỉ rời máy khi thầy cô chủ động
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-brand-ink/90">
          <li>
            <strong>Gửi góp ý:</strong> mở ứng dụng email của thầy cô. Nếu thầy
            cô chọn đính kèm nhật ký kỹ thuật, tệp này chỉ có mã lỗi chấm, thời
            gian xử lý, loại lỗi, kiểu máy và phiên bản ứng dụng, không có dữ
            liệu học sinh. Email do thầy cô gửi và chúng tôi chỉ dùng để trả lời
            góp ý.
          </li>
          <li>
            <strong>Xuất PDF, chia sẻ, in, sao lưu:</strong> tệp đi đến nơi thầy
            cô chọn (máy in, ứng dụng khác, ổ lưu trữ). Chúng tôi không nhận
            được các tệp này.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          6. Quyền ứng dụng xin
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-brand-ink/90">
          <li>
            <strong>Camera:</strong> chụp phiếu trả lời để chấm điểm và chụp ảnh
            minh hoạ cho câu hỏi. Chỉ hỏi khi thầy cô bấm chụp; ảnh lưu trên
            máy.
          </li>
          <li>
            <strong>Ảnh và thư viện ảnh:</strong> chọn ảnh minh hoạ hoặc ảnh
            phiếu trả lời có sẵn. Ứng dụng chỉ đọc ảnh thầy cô chọn.
          </li>
          <li>
            <strong>Internet:</strong> để gửi báo cáo lỗi ở mục 3 và, khi thầy
            cô bật, sao lưu lên Google Drive ở mục 4.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">7. Trẻ em</h2>
        <p className="text-brand-ink/90">
          Ứng dụng dành cho giáo viên, không dành cho trẻ em và không thu thập
          dữ liệu của trẻ em.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          8. Thay đổi chính sách
        </h2>
        <p className="text-brand-ink/90">
          Khi chính sách thay đổi, chúng tôi cập nhật trang này và ngày hiệu lực
          ở đầu trang. Thay đổi lớn (ví dụ thêm dịch vụ gửi dữ liệu ra ngoài
          máy) sẽ được báo trong ứng dụng trước khi áp dụng.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">9. Liên hệ</h2>
        <p className="text-brand-ink/90">
          Mọi câu hỏi về quyền riêng tư, vui lòng liên hệ qua email:{" "}
          <a
            href="mailto:gopy@1001bode.vn"
            className="font-bold text-brand-blue underline"
          >
            gopy@1001bode.vn
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
