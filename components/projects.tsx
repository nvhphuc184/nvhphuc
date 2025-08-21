"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Code, Database, Globe, Smartphone } from "lucide-react"

export default function Projects() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const projects = [
    {
      title: "SoundBlast",
      description: "SPA nghe nhạc với giao diện hiện đại",
      technologies: ["HTML", "CSS", "JavaScript", "Angular"],
      image: "/images/project-soundblast.png",
      icon: Smartphone,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      details: "Ứng dụng web nghe nhạc single-page với Angular, tích hợp player hiện đại và quản lý playlist.",
      features: ["Giao diện responsive", "Audio player tùy chỉnh", "Quản lý playlist", "Search & filter"],
    },
    {
      title: "Java App KafeHouse",
      description: "Hệ thống quản lý quán cà phê toàn diện",
      technologies: ["Java", "MySQL", "Swing", "JDBC"],
      image: "/images/project-kafehouse.jpg",
      icon: Database,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      details: "Ứng dụng desktop Java quản lý đầy đủ các chức năng của quán cà phê từ order đến báo cáo.",
      features: ["Quản lý order", "Tính lương nhân viên", "Quản lý tồn kho", "Báo cáo doanh thu"],
    },
    {
      title: "TARS Web App",
      description: "Hệ thống quản lý bưu cục hiện đại",
      technologies: [".NET", "C#", "SQL Server", "Bootstrap"],
      image: "/images/project-tars.png",
      icon: Globe,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      details: "Web application .NET Core quản lý hoạt động bưu cục với giao diện thân thiện và tính năng đầy đủ.",
      features: ["Quản lý gói hàng", "Tracking đơn hàng", "Quản lý khách hàng", "Báo cáo thống kê"],
    },
    {
      title: "Web Bán Sách",
      description: "E-commerce platform cho sách",
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
      image: "/images/nhasachtuonglai.png",
      icon: Code,
      color: "text-red-500",
      bgColor: "bg-red-50",
      details: "Website bán sách online với Laravel, tích hợp đầy đủ tính năng e-commerce và quản lý kho.",
      features: ["Catalog sản phẩm", "Giỏ hàng", "Thanh toán online", "Quản lý đơn hàng"],
    },
    {
      title: "EShopper",
      description: "Nền tảng bán thiết bị điện tử",
      technologies: [".NET", "Entity Framework", "SQL Server", "jQuery"],
      image: "/images/project-eshop.png",
      icon: Smartphone,
      color: "text-green-500",
      bgColor: "bg-green-50",
      details:
        "E-commerce website chuyên về thiết bị điện tử với .NET, giao diện hiện đại và tính năng mua sắm hoàn chỉnh.",
      features: ["Catalog điện tử", "So sánh sản phẩm", "Review & rating", "Quản lý inventory"],
    },
    {
      title: "Smart Travel",
      description: "Techwiz Web Design 2024 - Hoàn thành trong 3 ngày",
      technologies: ["Angular", "TypeScript", "SCSS", "API Integration"],
      image: "/images/project-travel.png",
      icon: Globe,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      details:
        "Dự án Angular SPA cho cuộc thi Techwiz 2024, hoàn thành trong thời gian kỷ lục 3 ngày với đầy đủ tính năng.",
      features: ["Booking tours", "Tìm kiếm địa điểm", "Responsive design", "Real-time updates"],
      highlight: true,
    },
  ]

  useEffect(() => {
    const observers = projects.map((_, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.2 },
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
    <section id="projects" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
            <span className="gradient-text">Các Dự Án Nổi Bật</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Những dự án thể hiện kỹ năng lập trình và khả năng giải quyết vấn đề thực tế
          </p>
          {/* <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/10">
            <h3 className="text-xl font-semibold mb-2 gradient-text">Trải Nghiệm Thực Tế</h3>
            <p className="text-muted-foreground">
              Hành trình từ thực tập sinh đến nhân viên chính thức - nơi đam mê được thể hiện và phát triển
            </p>
          </div> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            const isVisible = visibleItems.includes(index)

            return (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card
                  className={`group hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border-2 hover:border-primary/20 h-full ${project.highlight ? "ring-2 ring-accent/50" : ""}`}
                >
                  <CardContent className="p-0 h-full flex flex-col">
                    {/* Project image */}
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {project.highlight && (
                        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                          Nổi bật
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      {/* Icon and title */}
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`p-2 rounded-lg ${project.bgColor} group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon className={`h-5 w-5 ${project.color}`} />
                        </div>
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4 flex-1">{project.description}</p>

                      {/* Technologies */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features - shown on hover */}
                      <div className="group-hover:max-h-32 max-h-0 overflow-hidden transition-all duration-500 mb-4">
                        <div className="pt-4 border-t border-border">
                          <p className="text-sm text-foreground mb-2">{project.details}</p>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {project.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-primary rounded-full"></div>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2 mt-auto">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 group-hover:border-primary group-hover:text-primary transition-colors bg-transparent"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Demo
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 group-hover:border-primary group-hover:text-primary transition-colors bg-transparent"
                        >
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
