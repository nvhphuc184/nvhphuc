"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  const [typingComplete, setTypingComplete] = useState(false)

  useEffect(() => {
    // Complete typing animation after 4 seconds
    const timer = setTimeout(() => {
      setTypingComplete(true)
    }, 4000)

    return () => clearTimeout(timer)
  }, [])

  const scrollToNext = () => {
    const nextSection = document.getElementById("achievements")
    nextSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating animated icons */}
        <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: "0s" }}>
          <div className="text-4xl">💻</div>
        </div>
        <div className="absolute top-32 right-20 animate-float" style={{ animationDelay: "1s" }}>
          <div className="text-4xl">🎶</div>
        </div>
        <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: "2s" }}>
          <div className="text-4xl">☕</div>
        </div>
        <div className="absolute top-40 right-10 animate-float" style={{ animationDelay: "0.5s" }}>
          <div className="text-4xl">✈️</div>
        </div>
        <div className="absolute bottom-40 right-32 animate-float" style={{ animationDelay: "1.5s" }}>
          <div className="text-4xl">🤝</div>
        </div>

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/hero-bg.png')] bg-cover bg-center"></div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Profile image */}
        <div className="mb-8 animate-fade-in-up">
          <div className="relative inline-block">
            <img
              src="/images/profile-placeholder.jpg"
              alt="Nguyễn Văn Hoàng Phúc"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary/20 shadow-2xl mx-auto"
            />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Main heading */}
        <div className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4">
            <span className="gradient-text">Xin chào!</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
            Mình là <span className="text-primary font-bold">Nguyễn Văn Hoàng Phúc</span>
          </h2>
        </div>

        {/* Typing animation tagline */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <div className="text-lg md:text-xl text-muted-foreground mb-4 h-8">
            <span className={`${!typingComplete ? "typing-effect" : ""} inline-block`}>
              Sinh viên Lập trình viên Quốc tế Aptech – CUSC
            </span>
          </div>
        </div>

        {/* Description */}
        <div
          className={`mb-12 animate-fade-in-up ${typingComplete ? "opacity-100" : "opacity-0"} transition-opacity duration-1000`}
        >
          <p className="text-lg md:text-xl leading-relaxed text-foreground max-w-3xl mx-auto">
            Hành trình của mình bắt đầu từ <span className="font-semibold text-primary">giải Nhất Tin học cấp 2</span>,
            trải qua nhiều thử thách, nhiều công việc khác nhau, cho đến khi chọn lại đam mê với công nghệ. <br />Mình yêu{" "}
            <span className="font-semibold">code 💻</span>, thích <span className="font-semibold">âm nhạc 🎶</span>,
            <span className="font-semibold"> cà phê ☕</span>, và mong muốn mang lại <br />những dự án thú vị, sáng
            tạo và giúp ích cho cộng đồng.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up ${typingComplete ? "opacity-100" : "opacity-0"} transition-opacity duration-1000`}
          style={{ animationDelay: "2s" }}
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            Xem Dự Án
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-transparent"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Liên Hệ
          </Button>
        </div>

        {/* Scroll indicator */}
        <div
          className={`animate-bounce ${typingComplete ? "opacity-100" : "opacity-0"} transition-opacity duration-1000`}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToNext}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronDown className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-background/20 pointer-events-none"></div>
    </section>
  )
}
