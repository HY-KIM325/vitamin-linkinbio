import type { Metadata, Viewport } from "next";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "비타민 한의원 | 건강한 다이어트, 통증 치료",
  description: "과학적인 진단과 1:1 맞춤 설계를 통해 건강하게 감량하고, 필요에 따라 통증과 소화 기능까지 함께 회복하는 지속 가능한 한의원",
  keywords: ["한의원", "다이어트", "체중감량", "통증치료", "강남한의원", "비타민한의원"],
  openGraph: {
    title: "비타민 한의원",
    description: "과학적인 진단과 1:1 맞춤 설계를 통해 건강하게 감량하는 한의원",
    type: "website",
    locale: "ko_KR",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#EC713F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
