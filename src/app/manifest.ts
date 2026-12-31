import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "1001 bộ đề",
    short_name: "1001 bộ đề",
    description:
      "Soạn đề trắc nghiệm, tạo đề theo ma trận (ba-rem), trộn nhiều mã đề, xuất PDF kèm phiếu QR và chấm nhanh bằng camera.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFF",
    theme_color: "#1D4ED8",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
