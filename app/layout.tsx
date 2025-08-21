import type React from "react"
import type { Metadata } from "next"
import { Inter, Noto_Sans } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
})

const notoSans = Noto_Sans({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-noto-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Nguyễn Văn Hoàng Phúc - Portfolio",
  description: "Sinh viên Lập trình viên Quốc tế Aptech - CUSC. Hành trình từ giải Nhất Tin học đến lập trình viên.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${notoSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
