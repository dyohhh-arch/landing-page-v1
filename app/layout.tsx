import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ilsang Cheobang",
  description: "Daily ritual apothecary",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
