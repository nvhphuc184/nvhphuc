"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Target, Users, Clock, DollarSign, Briefcase, BookOpen, Award } from "lucide-react"

export default function SchoolChoice() {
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

  const reasons = [
    {
      icon: Target,
      title: "Đúng chuyên ngành",
      description: "Chương trình học tập trung vào lập trình và công nghệ thông tin",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: BookOpen,
      title: "Thực hành thực tế",
      description: "Học qua dự án thực tế, không chỉ lý thuyết suông",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: CheckCircle,
      title: "Không môn đại trà",
      description: "Tập trung vào kỹ năng chuyên môn, bỏ qua các môn không cần thiết",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: Clock,
      title: "Buổi học linh hoạt",
      description: "Thời gian học phù hợp với sinh viên đi làm",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: Users,
      title: "Giáo viên tận tâm",
      description: "Đội ngũ giảng viên có kinh nghiệm thực tế trong ngành",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: Award,
      title: "Giáo trình thực chiến",
      description: "Học thật việc thật với các công nghệ mới nhất",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
    },
    {
      icon: DollarSign,
      title: "Học phí cạnh tranh",
      description: "Chi phí hợp lý so với chất lượng đào tạo",
      color: "text-teal-500",
      bgColor: "bg-teal-50",
    },
    {
      icon: Briefcase,
      title: "Cơ hội việc làm",
      description: "Hỗ trợ tìm việc và kết nối với doanh nghiệp",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
    },
  ]

  return (
    <section id="school-choice" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-bold font-serif mb-4 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          >
            <span className="gradient-text">Tại Sao Chọn CUSC - Aptech?</span>
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
            style={{ animationDelay: "0.2s" }}
          >
            Sau nhiều cân nhắc, mình đã chọn CUSC - Aptech vì những lý do thuyết phục sau đây
          </p>
        </div>

        {/* Main reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 transform hover:scale-105 border-2 hover:border-primary/20 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center h-full flex flex-col">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${reason.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-8 w-8 ${reason.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors flex-grow">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Featured highlight */}
        <div
          className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          style={{ animationDelay: "1.2s" }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 hover:shadow-2xl transition-all duration-500">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center gap-4 mb-6">
                <div className="text-4xl animate-float">💻</div>
                <div className="text-4xl animate-float" style={{ animationDelay: "1s" }}>
                  🤝
                </div>
                <div className="text-4xl animate-float" style={{ animationDelay: "2s" }}>
                  🎯
                </div>
              </div>
              <h3 className="text-2xl font-bold font-serif mb-4">
                <span className="gradient-text">Lựa Chọn Đúng Đắn</span>
              </h3>
              <p className="text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed">
                CUSC - Aptech không chỉ cung cấp kiến thức chuyên môn mà còn tạo điều kiện để mình phát triển toàn diện.
                Với môi trường học tập thực tế, giáo viên tận tâm và cơ hội việc làm cao, đây thực sự là nơi lý tưởng để
                theo đuổi đam mê lập trình.
              </p>
              <div className="inline-flex items-center gap-2 text-primary font-semibold">
                <CheckCircle className="h-5 w-5" />
                <span>Quyết định sáng suốt năm 2023</span>
                <CheckCircle className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
