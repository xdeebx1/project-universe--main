import type { Metadata, Viewport } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
//   display: "swap",
// });
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Deeb — Project Universe",
  description: "مشروع Universe تفاعلي ثلاثي الأبعاد من تطوير أحمد ديب — مؤسس Deep Learn ومهندس ذكاء اصطناعي ومطور ويب متكامل.",
  openGraph: {
    title: "Ahmed Deeb — Project Universe",
    description: "تجربة فضاء سينمائية ثلاثية الأبعاد من تطوير أحمد ديب.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Deeb — Project Universe",
    description: "Explore the cosmos — a cinematic, real-time 3D space experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a12",
};

import { BandwidthMonitor } from "@/components/BandwidthMonitor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="ltr">
      <body className={`font-sans antialiased`}>
        <BandwidthMonitor />
        {children}
      </body>
    </html>
  );
}
