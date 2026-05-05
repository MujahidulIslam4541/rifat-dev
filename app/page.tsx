import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Education from "@/components/education"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import WakaServer from "./wakatime.server"
import WakaDashboard from "@/components/wakatime-dashboard"

export default async function Page() {
  const wakaData = await WakaServer()

  return (
    <div className="min-h-svh">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        {/* WakaTime Dashboard (server data) */}
        <div className="mx-auto max-w-5xl px-6">
          <WakaDashboard data={wakaData} />
        </div>
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
