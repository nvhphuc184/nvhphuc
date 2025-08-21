"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Heart, Coffee, Music } from "lucide-react"

export default function Contact() {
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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "nguyenvanhoangphuc.vn@gmail.com",
      href: "mailto:nguyenvanhoangphuc.vn@gmail.com",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Phone,
      label: "Số điện thoại",
      value: "0776538655",
      href: "tel:0776538655",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: MapPin,
      label: "Địa điểm",
      value: "Việt Nam",
      href: "#",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-bold font-serif mb-4 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          >
            <span className="gradient-text">Liên Hệ & Kết Nối</span>
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
            style={{ animationDelay: "0.2s" }}
          >
            Hãy cùng nhau tạo ra những dự án tuyệt vời và chia sẻ đam mê công nghệ
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon
            return (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 transform hover:scale-105 border-2 hover:border-primary/20 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${contact.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-8 w-8 ${contact.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {contact.label}
                  </h3>
                  <a
                    href={contact.href}
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    {contact.value}
                  </a>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main contact card */}
        <div
          className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-8"}`}
          style={{ animationDelay: "0.8s" }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 hover:shadow-2xl transition-all duration-500">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center gap-4 mb-6">
                <div className="text-4xl animate-float">👋</div>
                <div className="text-4xl animate-float" style={{ animationDelay: "1s" }}>
                  💬
                </div>
                <div className="text-4xl animate-float" style={{ animationDelay: "2s" }}>
                  🤝
                </div>
              </div>
              <h3 className="text-2xl font-bold font-serif mb-4">
                <span className="gradient-text">Cùng Nhau Tạo Nên Điều Tuyệt Vời</span>
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Mình luôn sẵn sàng lắng nghe và thảo luận về các ý tưởng dự án mới. Dù là freelance, full-time hay chỉ
                đơn giản là chia sẻ kinh nghiệm, hãy liên hệ với mình nhé!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => window.open("mailto:nguyenvanhoangphuc.vn@gmail.com", "_blank")}
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Gửi Email
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-transparent"
                  onClick={() => window.open("tel:0776538655", "_blank")}
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Gọi Điện
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-2 mb-4">
            <Heart className="h-5 w-5 text-red-500 animate-pulse" />
            <Coffee className="h-5 w-5 text-amber-500 animate-bounce" />
            <Music className="h-5 w-5 text-purple-500 animate-pulse" />
          </div>
          <p className="text-muted-foreground">
            Được tạo với <span className="text-red-500">❤️</span>, <span className="text-amber-500">☕</span> và{" "}
            <span className="text-purple-500">🎶</span>
          </p>
          <p className="text-sm text-muted-foreground mt-2">© 2025 Nguyễn Văn Hoàng Phúc. Tất cả quyền được bảo lưu.</p>
        </div>
      </footer>
    </section>
  )
}
