import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "중앙해양특수구조단 | 수중수색 안전문화 통합척도 CH01~16 · ABC 개발기록·KPI 30 통합",
  description:
    "중앙해양특수구조단 수중수색 안전문화 통합척도(Chapter 1~16), 교재학습·실습 9영역, CH01~06 실전 스마트앱, CH01~10 ABC·KPI 30 통합 연구 플랫폼",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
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
