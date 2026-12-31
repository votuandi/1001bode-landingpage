import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Điều khoản dịch vụ",
  description:
    "Điều khoản dịch vụ áp dụng cho ứng dụng di động 1001 bộ đề (iOS và Android), phù hợp pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      badge="Pháp lý · Terms of Service"
      title="Điều khoản dịch vụ – 1001 bộ đề"
      effectiveDate="30/12/2026"
      developer="Vo Tuan Di (1001 bộ đề)"
      summary="Tài liệu điều khoản dịch vụ áp dụng cho ứng dụng di động 1001 bộ đề (iOS và Android), được soạn thảo phù hợp với kiến trúc xử lý ngoại tuyến của ứng dụng và quy định pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam hiện hành."
    >
      <p className="rounded-2xl border-2 border-brand-ink bg-brand-yellowSoft p-4 text-sm font-semibold">
        Bằng việc tải xuống, cài đặt hoặc sử dụng ứng dụng{" "}
        <strong>1001 bộ đề</strong> (&ldquo;Ứng dụng&rdquo;), thầy cô và người
        dùng (&ldquo;Người dùng&rdquo;) xác nhận đã đọc, hiểu và đồng ý tuân thủ
        các Điều khoản dịch vụ này cùng{" "}
        <Link
          href="/chinh-sach-quyen-rieng-tu"
          className="text-brand-blue underline"
        >
          Chính sách quyền riêng tư
        </Link>
        .
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          1. Phạm vi dịch vụ và đặc điểm vận hành
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-brand-ink/90">
          <li>
            <strong>1001 bộ đề</strong> là công cụ hỗ trợ giáo viên THCS, THPT
            và người làm công tác giảng dạy: soạn đề trắc nghiệm (4 đáp án và
            cấu trúc 3 phần), quản lý kho câu hỏi và hệ thống tag, rút câu hỏi
            theo ma trận (ba-rem), trộn đề thành nhiều mã đề, xuất tệp PDF đề
            thi kèm phiếu trả lời có mã QR, chấm phiếu bằng camera (OMR) và
            thống kê kết quả học tập.
          </li>
          <li>
            Ứng dụng được thiết kế hoạt động{" "}
            <strong>ngoại tuyến (offline-first)</strong>, không có máy chủ trung
            tâm lưu trữ bài thi hay dữ liệu học sinh. Toàn bộ dữ liệu được lưu
            trực tiếp trên thiết bị của Người dùng, trừ trường hợp Người dùng
            chủ động sử dụng tính năng sao lưu mã hóa lên Google Drive cá nhân
            hoặc tự xuất/chia sẻ tệp qua ứng dụng khác.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          2. Căn cứ pháp lý áp dụng (Pháp luật Việt Nam)
        </h2>
        <p className="text-brand-ink/90">
          Điều khoản dịch vụ này được xây dựng và điều chỉnh theo pháp luật nước
          Cộng hòa Xã hội Chủ nghĩa Việt Nam hiện hành, bao gồm nhưng không giới
          hạn ở:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-brand-ink/90">
          <li>
            <strong>Bộ luật Dân sự số 91/2015/QH13</strong> (về giao kết, thực
            hiện thỏa thuận dân sự và giới hạn trách nhiệm);
          </li>
          <li>
            <strong>Luật Sở hữu trí tuệ số 50/2005/QH11</strong> (được sửa đổi,
            bổ sung năm 2009, 2019 và 2022);
          </li>
          <li>
            <strong>
              Luật Bảo vệ quyền lợi người tiêu dùng số 19/2023/QH15
            </strong>{" "}
            (về minh bạch thông tin dịch vụ, giao dịch số và quyền của người
            tiêu dùng);
          </li>
          <li>
            <strong>Luật Giao dịch điện tử số 20/2023/QH15</strong> (về giá
            trị thông điệp dữ liệu và giao dịch trên môi trường điện tử);
          </li>
          <li>
            <strong>Luật An ninh mạng số 24/2018/QH14</strong> (về hành vi bị
            nghiêm cấm trên không gian mạng);
          </li>
          <li>
            <strong>
              Nghị định số 13/2023/NĐ-CP và pháp luật về Bảo vệ dữ liệu cá nhân
            </strong>{" "}
            (về trách nhiệm bảo vệ dữ liệu cá nhân của học sinh và người dùng).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          3. Quyền sở hữu trí tuệ
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-brand-ink/90">
          <li>
            <strong>Quyền của Nhà phát triển:</strong> Mã nguồn, giao diện,
            biểu tượng, thiết kế phiếu trả lời (<code>SheetLayout</code>), thuật
            toán trộn đề, xử lý ảnh OMR và tài liệu hướng dẫn thuộc quyền sở hữu
            hợp pháp của Nhà phát triển theo Luật Sở hữu trí tuệ Việt Nam. Người
            dùng được cấp quyền sử dụng cá nhân, không độc quyền, không chuyển
            nhượng; không được sao chép, dịch ngược mã nguồn, phân phối lại hoặc
            khai thác thương mại Ứng dụng khi chưa có sự đồng ý bằng văn bản.
          </li>
          <li>
            <strong>Quyền của Người dùng đối với nội dung:</strong> Toàn bộ
            câu hỏi, đáp án, hình ảnh minh họa, bộ đề, ma trận, danh sách lớp và
            điểm số do Người dùng soạn thảo hoặc nhập vào hoàn toàn thuộc quyền
            sở hữu và quyền kiểm soát của Người dùng. Nhà phát triển không có
            quyền truy cập, không thu thập và không đòi hỏi bất kỳ quyền sở hữu
            nào đối với nội dung này.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          4. Trách nhiệm của Người dùng khi sử dụng
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-brand-ink/90">
          <li>
            <strong>Nội dung hợp pháp:</strong> Người dùng tự chịu trách nhiệm
            về tính chính xác chuyên môn, quyền tác giả của câu hỏi/tài liệu
            nhập vào (bao gồm tệp Word, ảnh minh họa) và cam kết không tạo, lưu
            trữ hay phát tán nội dung vi phạm pháp luật Việt Nam, thuần phong mỹ
            tục hoặc Điều 8 Luật An ninh mạng 2018.
          </li>
          <li>
            <strong>Bảo vệ dữ liệu cá nhân của học sinh:</strong> Khi nhập họ
            tên, số báo danh, lớp học, điểm số hoặc chụp ảnh phiếu làm bài của
            học sinh, Người dùng giữ vai trò bên kiểm soát/xử lý dữ liệu trực
            tiếp trên thiết bị và có trách nhiệm bảo vệ thiết bị (mật khẩu khóa
            máy), tuân thủ quy định của nhà trường và pháp luật về bảo vệ dữ
            liệu cá nhân (bao gồm dữ liệu của trẻ em/học sinh dưới 16 tuổi).
          </li>
          <li>
            <strong>
              Kiểm tra kết quả chấm OMR trước khi công bố chính thức:
            </strong>{" "}
            Công nghệ nhận diện phiếu bằng camera (OMR) là công cụ hỗ trợ chấm
            nhanh và có thể bị ảnh hưởng bởi chất lượng in, ánh sáng, giấy nhàu
            hoặc cách tô mờ của học sinh. Ứng dụng luôn đánh dấu{" "}
            <strong>&ldquo;Cần xem lại&rdquo;</strong> khi không chắc chắn.
            Người dùng có trách nhiệm rà soát lại các bài/câu &ldquo;Cần xem
            lại&rdquo; và kiểm tra đối chiếu trước khi xác nhận, công bố điểm
            chính thức.
          </li>
          <li>
            <strong>Sao lưu và bảo vệ mật khẩu sao lưu:</strong> Dữ liệu lưu
            trên thiết bị sẽ bị xóa nếu gỡ Ứng dụng hoặc mất máy. Nếu sử dụng
            tính năng sao lưu mã hóa lên Google Drive cá nhân, Người dùng tự
            chịu trách nhiệm ghi nhớ mật khẩu mã hóa; Nhà phát triển không lưu
            giữ mật khẩu và không thể khôi phục dữ liệu khi quên mật khẩu.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          5. Tính năng miễn phí, gói trả phí và hoàn tiền (nếu áp dụng)
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-brand-ink/90">
          <li>
            Ứng dụng cung cấp các tính năng miễn phí và có thể cung cấp gói nâng
            cấp trả phí (ví dụ: gói Pro) được công bố rõ ràng mức giá và phạm vi
            tính năng trước khi Người dùng xác nhận mua theo quy định của Luật
            Bảo vệ quyền lợi người tiêu dùng 2023.
          </li>
          <li>
            Mọi giao dịch mua trong ứng dụng (In-App Purchase), gia hạn, khôi
            phục giao dịch hoặc yêu cầu hoàn tiền được xử lý trực tiếp thông qua{" "}
            <strong>Apple App Store</strong> hoặc <strong>Google Play</strong>{" "}
            theo chính sách thanh toán và hoàn tiền của từng nền tảng.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          6. Giới hạn trách nhiệm
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-brand-ink/90">
          <li>
            Ứng dụng được cung cấp theo nguyên trạng (&ldquo;nguyên hiện
            trạng&rdquo;). Nhà phát triển nỗ lực đảm bảo độ ổn định, chính xác
            của thuật toán trộn đề, xuất PDF và chấm OMR nhưng không cam kết Ứng
            dụng hoàn toàn không phát sinh lỗi kỹ thuật trong mọi điều kiện phần
            cứng, hệ điều hành hoặc chất lượng bản in/ánh sáng thực tế.
          </li>
          <li>
            Trong phạm vi tối đa pháp luật Việt Nam cho phép, Nhà phát triển
            không chịu trách nhiệm đối với thiệt hại gián tiếp, mất dữ liệu do
            thiết bị hư hỏng/thất lạc/gỡ ứng dụng chưa sao lưu, quên mật khẩu
            sao lưu mã hóa, hoặc sai sót điểm số do Người dùng không rà soát các
            cảnh báo &ldquo;Cần xem lại&rdquo;.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          7. Thay đổi điều khoản và chấm dứt sử dụng
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-brand-ink/90">
          <li>
            Nhà phát triển có quyền cập nhật Điều khoản dịch vụ này khi có thay
            đổi về tính năng hoặc quy định pháp luật. Phiên bản mới nhất kèm
            ngày hiệu lực luôn được hiển thị trong mục{" "}
            <strong>Cài đặt › Điều khoản dịch vụ</strong>. Việc tiếp tục sử dụng
            Ứng dụng sau ngày hiệu lực đồng nghĩa với việc Người dùng chấp nhận
            điều khoản cập nhật.
          </li>
          <li>
            Người dùng có thể ngừng sử dụng và gỡ cài đặt Ứng dụng bất cứ lúc
            nào.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          8. Luật điều chỉnh và giải quyết tranh chấp
        </h2>
        <p className="text-brand-ink/90">
          Điều khoản này được điều chỉnh và giải thích theo pháp luật nước Cộng
          hòa Xã hội Chủ nghĩa Việt Nam. Mọi tranh chấp phát sinh liên quan đến
          việc sử dụng Ứng dụng sẽ được ưu tiên giải quyết bằng thương lượng,
          hòa giải trên tinh thần thiện chí; trường hợp không đạt được thỏa
          thuận, tranh chấp sẽ được giải quyết tại Tòa án nhân dân có thẩm quyền
          tại Việt Nam.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-brand-blue">
          9. Thông tin liên hệ
        </h2>
        <p className="text-brand-ink/90">
          Mọi thắc mắc, khiếu nại hoặc góp ý về Điều khoản dịch vụ, vui lòng
          liên hệ qua email:{" "}
          <a
            href="mailto:gopy@1001bode.vn"
            className="font-bold text-brand-blue underline"
          >
            gopy@1001bode.vn
          </a>{" "}
          (hoặc mục <strong>Cài đặt › Gửi góp ý</strong> trong Ứng dụng).
        </p>
      </section>
    </LegalLayout>
  );
}
