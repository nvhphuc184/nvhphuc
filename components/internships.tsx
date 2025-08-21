"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Building, Star } from "lucide-react"

export default function Internships() {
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

  const internships = [
    {
      period: "04-06/2024",
      title: "Thực Tập Đầu Tiên",
      company: "POD - Software",
      role: "Tester & Frontend Developer",
      description: "Làm việc với CreatJS & Playwright, bước đầu trở lại với đam mê công nghệ",
      icon: Code,
      color: "text-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      image: "/images/print3d-internship.png",
      details: [
        "Học và áp dụng CreatJS cho frontend development",
        "Sử dụng Playwright để automated testing",
        "Trải nghiệm môi trường làm việc chuyên nghiệp đầu tiên",
        "Khám phá lại đam mê với lập trình sau thời gian dài",
         "Biết về NoSQL: print3d.io.vn",
      ],
    },
    {
      period: "07/2025 - Nay",
      title: "CT Group - DAIT",
      company: "CT Group - Tập đoàn hàng đầu về công nghệ",
      role: "Nhân Viên Tập Sự",
      description: "Đậu phỏng vấn nóng, thử việc 1 tháng, được giữ lại online, chuẩn bị full-time sau khi tốt nghiệp",
      icon: Building,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
      image: "/images/ctgroup-office.jpg",
      details: [
        "Vượt qua phỏng vấn với kết quả xuất sắc",
        "Hoàn thành thời gian thử việc 1 tháng thành công",
        "Được công ty tin tưởng và giữ lại làm việc online",
        "Chuẩn bị chuyển sang chế độ full-time sau khi ra trường",
      ],
    },
  ]

  return (
    <section id="internships" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-bold font-serif mb-4 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          >
            <span className="gradient-text">Trải Nghiệm Thực Tế</span>
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
            style={{ animationDelay: "0.2s" }}
          >
            Hành trình từ thực tập sinh đến nhân viên chính thức - <br />nơi đam mê được thể hiện và phát triển
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {internships.map((internship, index) => {
            const Icon = internship.icon
            return (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${internship.borderColor} border-2 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
                style={{ animationDelay: `${0.4 + index * 0.2}s` }}
              >
                <CardContent className="p-8">
                  {/* Header with icon and period */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-4 rounded-full ${internship.bgColor} group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`h-8 w-8 ${internship.color}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {internship.title}
                        </h3>
                        <p className={`text-sm font-semibold ${internship.color}`}>{internship.period}</p>
                      </div>
                    </div>
                    {index === 1 && (
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-5 w-5 fill-current" />
                        <span className="text-xs font-semibold">Hiện tại</span>
                      </div>
                    )}
                  </div>

                  {/* Company and role */}
                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-foreground mb-1">{internship.company}</h4>
                    <p className="text-muted-foreground font-medium">{internship.role}</p>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">{internship.description}</p>

                  {/* Image placeholder */}
                  <div className="mb-6 rounded-lg overflow-hidden bg-muted/50 h-32 flex items-center justify-center">
                    <img
                      src={internship.image || "/placeholder.svg"}
                      alt={`${internship.company} workplace`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Expandable details */}
                  <div className="group-hover:max-h-48 max-h-0 overflow-hidden transition-all duration-500">
                    <div className="pt-4 border-t border-border">
                      <h5 className="font-semibold mb-3 text-foreground">Những điều đã học được:</h5>
                      <ul className="space-y-2">
                        {internship.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start gap-2 text-sm">
                            <div
                              className={`w-1.5 h-1.5 rounded-full ${internship.color.replace("text-", "bg-")} mt-2 flex-shrink-0`}
                            ></div>
                            <span className="text-muted-foreground leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Inspirational message */}
        <div
          className={`mt-12 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          style={{ animationDelay: "0.8s" }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 hover:shadow-xl transition-all duration-500">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold font-serif mb-4">
                <span className="gradient-text">Không Ngừng Học Hỏi & Trải Nghiệm</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Mỗi cơ hội thực tập và làm việc đều là bước đệm quan trọng để khám phá bản thân, học hỏi những điều mới
                mẻ và đóng góp có ý nghĩa cho cộng đồng. Hành trình này không chỉ giúp mình phát triển kỹ năng chuyên
                môn mà còn tìm thấy niềm vui trong công việc mình yêu thích.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
