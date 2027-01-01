import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thực tập tuần 1 – Auth",
  description: "Thực hành luồng xác thực với DummyJSON",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body>
        <main className="card">{children}</main>
      </body>
    </html>
  );
}
