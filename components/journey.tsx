"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Trophy, Heart, Briefcase } from "lucide-react"

export default function Journey() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const journeyData = [
    {
      year: "2013",
      title: "Cấp 2 - Khởi Đầu Lập Trình",
      description: "Đội tuyển Tin học, Giải Nhất tỉnh → khởi đầu lập trình",
      icon: Trophy,
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      details:
        "Lần đầu tiên tham gia đội tuyển Tin học cấp 2 và đạt giải Nhất cấp tỉnh. Đây là bước khởi đầu quan trọng trong hành trình lập trình của mình.",
    },
    {
      year: "2014-2017",
      title: "Cấp 3 - Chuyên Tin",
      description: "Chuyên Tin, đội tuyển quốc gia",
      icon: GraduationCap,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      details:
        "Học chuyên Tin học và tham gia đội tuyển quốc gia. Thời gian này giúp mình xây dựng nền tảng vững chắc về lập trình và tư duy logic.",
    },
    {
      year: "2017-2019",
      title: "Đại Học - Thử Thách",
      description: "Học 2 năm Du lịch – Nhân văn, dừng do sức khỏe & gia đình",
      icon: Heart,
      color: "text-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      details:
        "Giai đoạn khó khăn khi phải tạm dừng việc học do vấn đề sức khỏe và gia đình. Đây là bài học quý giá về sự kiên trì và ưu tiên trong cuộc sống.",
    },
    {
      year: "2019-2023",
      title: "Trải Nghiệm Cuộc Sống",
      description: "Thu ngân, gia sư, phục vụ, quản lý phòng game, công nhân",
      icon: Briefcase,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      details:
        "Thời gian làm nhiều công việc khác nhau: thu ngân, gia sư, phục vụ, quản lý phòng game, công nhân. Những trải nghiệm này giúp mình hiểu rõ hơn về cuộc sống và tích lũy kỹ năng mềm quý báu.",
    },
  ]

  useEffect(() => {
    const observers = journeyData.map((_, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.3 },
      )
    })

    itemRefs.current.forEach((ref, index) => {
      if (ref && observers[index]) {
        observers[index].observe(ref)
      }
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <section id="journey" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
            <span className="gradient-text">Hành Trình Học Tập & Khám Phá</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Từ những bước đầu tiên với lập trình đến hành trình không ngừng học hỏi và khám phá bản thân
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary transform md:-translate-x-0.5"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {journeyData.map((item, index) => {
              const Icon = item.icon
              const isVisible = visibleItems.includes(index)
              const isLeft = index % 2 === 0

              return (
                <div
                  key={index}
                  ref={(el) => (itemRefs.current[index] = el)}
                  className={`relative flex items-center ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-10">
                    <div
                      className={`w-4 h-4 rounded-full bg-background border-4 transition-all duration-500 ${isVisible ? `${item.borderColor} scale-125` : "border-muted"}`}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${isLeft ? "md:pr-8" : "md:pl-8"}`}>
                    <Card
                      className={`group hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${item.borderColor} border-2 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <CardContent className="p-6">
                        {/* Icon and year */}
                        <div className="flex items-center gap-4 mb-4">
                          <div
                            className={`p-3 rounded-full ${item.bgColor} group-hover:scale-110 transition-transform duration-300`}
                          >
                            <Icon className={`h-6 w-6 ${item.color}`} />
                          </div>
                          <span className={`text-2xl font-bold ${item.color}`}>{item.year}</span>
                        </div>

                        {/* Title and description */}
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">{item.description}</p>

                        {/* Expandable details */}
                        <div className="group-hover:max-h-40 max-h-0 overflow-hidden transition-all duration-500">
                          <div className="pt-4 border-t border-border">
                            <p className="text-sm text-foreground leading-relaxed">{item.details}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for desktop layout */}
                  <div className="hidden md:block w-2/12"></div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 hover:shadow-xl transition-all duration-500">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold font-serif mb-4">
                <span className="gradient-text">Hành Trình Vẫn Tiếp Tục...</span>
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Mỗi thử thách đều là cơ hội để học hỏi và phát triển. Mình tin rằng việc làm những điều mình yêu thích,
                sống có ý nghĩa và đóng góp tích cực cho cộng đồng sẽ giúp mình trở thành phiên bản tốt nhất của chính
                mình.
              </p>
              <div className="flex justify-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div
                  className="w-2 h-2 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
