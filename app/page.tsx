import Hero from "@/components/hero"
import Achievements from "@/components/achievements"
import Journey from "@/components/journey"
import Internships from "@/components/internships"
import SchoolChoice from "@/components/school-choice"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import MusicPlayer from "@/components/music-player"
import ScrollToTop from "@/components/scroll-to-top"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative">
      <div className="animated-bg">
        <div
          className="floating-element floating-circle w-8 h-8"
          style={{ top: "10%", left: "10%", animationDelay: "0s" }}
        ></div>
        <div
          className="floating-element floating-star w-6 h-6"
          style={{ top: "20%", left: "80%", animationDelay: "2s" }}
        ></div>
        <div
          className="floating-element floating-triangle w-10 h-10"
          style={{ top: "60%", left: "5%", animationDelay: "4s" }}
        ></div>
        <div
          className="floating-element floating-leaf w-7 h-7"
          style={{ top: "80%", left: "90%", animationDelay: "6s" }}
        ></div>
        <div
          className="floating-element floating-circle w-5 h-5"
          style={{ top: "40%", left: "70%", animationDelay: "8s" }}
        ></div>
        <div
          className="floating-element floating-star w-8 h-8"
          style={{ top: "70%", left: "20%", animationDelay: "10s" }}
        ></div>
        <div
          className="floating-element floating-triangle w-6 h-6"
          style={{ top: "30%", left: "50%", animationDelay: "12s" }}
        ></div>
        <div
          className="floating-element floating-leaf w-9 h-9"
          style={{ top: "90%", left: "60%", animationDelay: "14s" }}
        ></div>
      </div>

      {/* Background music player - fixed position */}
      <MusicPlayer />

      {/* Scroll to top button */}
      <ScrollToTop />

      {/* Main content sections */}
      <Hero />
      <Achievements />
      <Journey />
      <Internships />
      <SchoolChoice />
      <Projects />
      <Contact />
    </main>
  )
}
