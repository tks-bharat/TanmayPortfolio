'use client'

import React, { useState } from 'react'
import { motion } from 'motion/react'
import { Github, Info, Loader2, ArrowUpRight } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '@/lib/portfolio-data'
import { generateProjectCaseStudy } from '@/ai/flows/generate-project-case-study'
import { useToast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type TrackFilter = 'all' | 'research' | 'applied'

const TRACK_FILTERS: { key: TrackFilter; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'research', label: 'Independent Research' },
  { key: 'applied', label: 'Applied ML & Systems' },
]

export function ProjectsSection() {
  const [filter, setFilter] = useState<TrackFilter>('all')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [loadingStudy, setLoadingStudy] = useState(false)
  const [caseStudy, setCaseStudy] = useState<string | null>(null)
  const { toast } = useToast()

  const visibleProjects = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.track === filter)

  const handleOpenCaseStudy = async (project: ProjectItem) => {
    setActiveProject(project)
    setCaseStudy(null)
    setLoadingStudy(true)

    try {
      const result = await generateProjectCaseStudy({
        projectName: project.title,
        problem: project.problem || project.description,
        solution: project.solution || '',
        technologies: project.technologies,
        impact: project.impact || '',
      })
      setCaseStudy(result.caseStudy)
    } catch (error) {
      console.error('Failed to generate case study:', error)
      toast({
        variant: 'destructive',
        title: 'Case study generation failed',
        description: 'Showing the project summary instead.',
      })
    } finally {
      setLoadingStudy(false)
    }
  }

  return (
    <section id="projects" className="py-20 md:py-28 border-b border-[#171412]/10 bg-[#efe9df]/55 text-[#171412]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171412]/15">
            <div>
              <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77716e]">
                04 <span className="text-[#ff4829]">/</span> Independent Research &amp; Systems Archive
              </p>
              <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
                Selected Works
              </h2>
            </div>

            <div className="flex flex-wrap gap-6" role="tablist" aria-label="Project category filter">
              {TRACK_FILTERS.map(tab => {
                const active = filter === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`pb-2 font-ea-mono text-xs font-semibold uppercase tracking-[0.14em] border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829] ${
                      active
                        ? 'border-[#ff4829] text-[#171412]'
                        : 'border-transparent text-[#77716e] hover:text-[#171412]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#171412]/35 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#171412]/10">
                    <span className="font-ea-display text-2xl font-black text-[#ff4829] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#77716e] tabular-nums">
                      {project.period}
                    </span>
                  </div>

                  <div>
                    <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77716e]">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-ea-display text-xl font-bold leading-snug text-[#171412]">
                      {project.title}
                    </h3>
                  </div>

                  <div className="bg-[#efe9df] border border-[#171412]/10 rounded-lg px-3.5 py-2.5">
                    <p className="font-ea-mono text-[10px] uppercase tracking-[0.16em] text-[#77716e]">Benchmark</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#171412] mt-0.5">{project.metric}</p>
                  </div>

                  <p className="text-sm text-[#171412]/80 leading-relaxed">{project.description}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#171412]/10">
                  <p className="font-ea-mono text-[11px] text-[#77716e] leading-relaxed">
                    {project.technologies
                      .split(',')
                      .slice(0, 4)
                      .map(t => t.trim())
                      .join(' · ')}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 font-ea-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#171412] hover:text-[#ff4829] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829] rounded"
                    >
                      <Info className="h-3.5 w-3.5 text-[#ff4829]" />
                      <span>Case Study</span>
                    </button>

                    {project.isPrivate ? (
                      <span className="font-ea-mono text-[11px] italic text-[#77716e]">currently private</span>
                    ) : (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open repository for ${project.title}`}
                        className="inline-flex items-center gap-1 font-ea-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#77716e] hover:text-[#171412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829] rounded"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={open => {
          if (!open) {
            setActiveProject(null)
            setCaseStudy(null)
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-[#fbf9f5] border-[#171412]/20 text-[#171412]">
          {activeProject && (
            <>
              <DialogHeader>
                <p className="font-ea-mono text-[11px] uppercase tracking-[0.16em] text-[#ff4829]">
                  {activeProject.category} · {activeProject.period}
                </p>
                <DialogTitle className="font-ea-display text-2xl font-black text-[#171412] pt-1">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="text-[#77716e]">
                  Technical Overview &amp; AI-Synthesized Case Study
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 pt-4">
                {loadingStudy ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-3">
                    <Loader2 className="h-7 w-7 animate-spin text-[#ff4829]" />
                    <p className="font-ea-mono text-xs uppercase tracking-[0.14em] text-[#77716e]">
                      Synthesizing technical case study...
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#efe9df] rounded-lg border border-[#171412]/10">
                        <h5 className="font-ea-mono font-semibold text-[11px] uppercase tracking-[0.14em] text-[#ff4829] mb-1">
                          Measured Impact
                        </h5>
                        <p className="text-sm text-[#171412] leading-relaxed">
                          {activeProject.impact || activeProject.metric}
                        </p>
                      </div>
                      <div className="p-4 bg-[#efe9df] rounded-lg border border-[#171412]/10">
                        <h5 className="font-ea-mono font-semibold text-[11px] uppercase tracking-[0.14em] text-[#ff4829] mb-1">
                          Technical Stack
                        </h5>
                        <p className="text-sm text-[#171412] leading-relaxed">{activeProject.technologies}</p>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-[#171412]/10 pt-4">
                      <h4 className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716e]">
                        Detailed Summary
                      </h4>
                      <p className="text-sm sm:text-base text-[#171412]/85 whitespace-pre-line leading-relaxed">
                        {caseStudy || activeProject.description}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}