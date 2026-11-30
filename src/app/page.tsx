import { Hero } from '@/components/portfolio/Hero'
import { AboutSection } from '@/components/portfolio/AboutSection'
import { PublicationsSection } from '@/components/portfolio/PublicationsSection'
import { ExperienceSection } from '@/components/portfolio/ExperienceSection'
import { ProjectsSection } from '@/components/portfolio/ProjectsSection'
import { SkillsSection } from '@/components/portfolio/SkillsSection'
import { AchievementsSection } from '@/components/portfolio/AchievementsSection'
import { Footer } from '@/components/portfolio/Footer'
import { EDUCATION } from '@/lib/portfolio-data'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4f0] text-[#171412] selection:bg-[#ff4829] selection:text-[#f6f4f0]">
      <main className="flex-grow">
        <Hero />
        <AboutSection />
        <PublicationsSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />

        <section id="education" className="py-20 md:py-28 bg-[#f6f4f0] text-[#171412]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="pb-8 border-b border-[#171412]/15">
              <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77716e]">
                07 <span className="text-[#ff4829]">/</span> Academic Lineage
              </p>
              <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
                Education
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.institution}
                  className="bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#171412]/10">
                      <span className="font-ea-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4829] tabular-nums">
                        {edu.period}
                      </span>
                      <span className="font-ea-mono text-[11px] text-[#77716e] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-ea-display text-xl font-bold text-[#171412] pt-1">{edu.program}</h3>
                    <p className="text-sm font-semibold text-[#77716e]">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                  <p className="text-sm text-[#171412]/80 border-t border-[#171412]/10 pt-3">{edu.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
