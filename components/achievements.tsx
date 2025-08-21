"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Star, Award, Users } from "lucide-react"

export default function Achievements() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const achievements = [
    {
      icon: Trophy,
      title: "Top 10 Sinh Viên",
      description: "Điểm cao năm nhất tại CUSC - Aptech",
      color: "text-yellow-500",
    },
    {
      icon: Star,
      title: "Tự Hào Sinh Viên CUSC",
      description: "Được CUSC vinh danh trên Facebook chính thức",
      color: "text-primary",
    },
    {
      icon: Award,
      title: "Được Mời Đi Thực Tập",
      description: "Tại POD Software nhờ thành tích học tập xuất sắc",
      color: "text-accent",
    },
    {
      icon: Users,
      title: "Nhân Viên Tập Sự",
      description: "Tại CT Group - DAIT, được giữ lại sau thử việc",
      color: "text-green-500",
    },
  ]

  return (
    <section id="achievements" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-bold font-serif mb-4 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          >
            <span className="gradient-text">Thành Tựu Nổi Bật</span>
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
            style={{ animationDelay: "0.2s" }}
          >
            Những cột mốc quan trọng trong hành trình không ngừng học hỏi và khám phá bản thân
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 transform hover:scale-105 border-2 hover:border-primary/20 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-background shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-8 w-8 ${achievement.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{achievement.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Featured achievement */}
        <div
          className={`mt-12 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          style={{ animationDelay: "0.8s" }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 hover:shadow-2xl transition-all duration-500">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <img src="/images/cusc-achievement.png" alt="CUSC Achievement" className="h-20 w-auto" />
              </div>
              <h3 className="text-2xl font-bold font-serif mb-4">
                <span className="gradient-text">
                  "TỰ HÀO SINH VIÊN CUSC – VIỆC LÀM TRONG TAY KHI CÒN TRÊN GHẾ NHÀ TRƯỜNG!"
                </span>
              </h3>
              <p className="text-muted-foreground mb-4">
                Được CUSC - Aptech vinh danh - minh chứng cho tinh thần học hỏi và đóng góp tích cực
              </p>
              <div className="inline-flex items-center gap-2 text-primary font-semibold">
                <Star className="h-5 w-5" />
                <span>Thành tựu đặc biệt</span>
                <Star className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
