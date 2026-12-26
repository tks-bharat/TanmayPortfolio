'use client'

import React, { useState } from 'react'
import { motion } from 'motion/react'
import { Wand2, Loader2, Sparkles, BookOpenCheck } from 'lucide-react'
import { generateAboutMeSummary } from '@/ai/flows/generate-about-me-summary'
import { PERSONAL_INFO, RESEARCH_AFFILIATION } from '@/lib/portfolio-data'
import { useToast } from '@/hooks/use-toast'

export function AboutSection() {
  const [summary, setSummary] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleGenerateSummary = async () => {
    setLoading(true)
    try {
      const result = await generateAboutMeSummary({
        professionalExperience:
          'B.Tech in Data Science and Artificial Intelligence at IIT Bhilai (2022 – May 2026; Degree Conferred October 24, 2026). Researcher at MATRA Lab with a peer-reviewed PAKDD 2026 paper (Springer LNCS 16600, presented in Hong Kong), a sole-authored EACL 2027 System Demonstrations paper (accepted), first-author IEEE TKDE preprint, the DC-GRPO paper "The Weight of Consensus" (under review at TMLR), and IIT Bhilai AI/ML Safety course curation. Program Committee Member for WSDM 2027 and reviewer for the Amazon Trusted AI Symposium 2027. Quantitative Research Consultant at WorldQuant BRAIN (International Quant Championship National Finals, #116 Data Creation Challenge), #1 ranked Financial Research Associate Intern at PredictRAM (2.202 Sharpe regime system), and Software & OCR Engineering Intern at Mega Forte Singapore.',
        aspirations:
          'Advancing mechanistic interpretability, knowledge-grounded activation steering, and uncertainty-conditioned alignment for trustworthy AI systems alongside rigorous quantitative market modeling.',
        interests:
          'Published poet, musician, badminton and cricket player, nature enthusiast, and multilingual songwriter crafting lyrics in Korean, Japanese, and English (especially K-pop).',
      })
      setSummary(result.summary)
    } catch (error) {
      console.error('Failed to generate summary:', error)
      toast({
        variant: 'destructive',
        title: 'Generation failed',
        description: 'Unable to generate AI biography right now. Please try again later.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="about" className="py-20 md:py-28 border-b border-[#171412]/10 bg-[#f6f4f0] text-[#171412]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#171412]/15">
            <div>
              <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77716e]">
                01 <span className="text-[#ff4829]">/</span> Identity &amp; Academic Background
              </p>
              <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
                About the Researcher
              </h2>
            </div>

            <button
              type="button"
              onClick={handleGenerateSummary}
              disabled={loading}
              className="inline-flex items-center gap-2.5 self-start md:self-auto px-5 h-11 rounded-full border border-[#171412]/35 bg-[#fbf9f5] text-[#171412] font-ea-mono text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#171412] hover:text-[#f6f4f0] hover:border-[#171412] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#ff4829]" />
              ) : (
                <Wand2 className="h-4 w-4 text-[#ff4829]" />
              )}
              <span>{loading ? 'Synthesizing...' : summary ? 'Regenerate AI Bio' : 'Enhance with AI'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10">
            <div className="lg:col-span-7 bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-[#171412]/10 pb-4">
                  <span className="font-ea-mono text-[11px] uppercase tracking-[0.18em] text-[#77716e]">
                    {summary ? 'AI-Synthesized Profile' : 'Editorial Biography'}
                  </span>
                  {summary && (
                    <span className="inline-flex items-center gap-1.5 font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#ff4829]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Live Summary
                    </span>
                  )}
                </div>

                {summary ? (
                  <p className="text-lg sm:text-xl leading-relaxed text-[#171412] whitespace-pre-line font-normal">
                    {summary}
                  </p>
                ) : (
                  <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#171412]/85">
                    <p>
                      I am <strong className="font-semibold text-[#171412]">{PERSONAL_INFO.name}</strong>, a graduate
                      with a {PERSONAL_INFO.degree} from {PERSONAL_INFO.institution} ({PERSONAL_INFO.academicDates},
                      conferred {PERSONAL_INFO.degreeConferred}).
                    </p>
                    <p>
                      At {RESEARCH_AFFILIATION.lab} under {RESEARCH_AFFILIATION.supervisor}, my work centers on
                      knowledge-graph-guided activation steering, defactualization gates for zero-leakage agentic
                      generation, and reward-validity auditing in reinforcement learning. Outside the lab, I apply the
                      same statistical rigor to market-neutral alpha discovery at WorldQuant BRAIN and multi-year
                      regime modeling.
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#171412]/10">
                <div>
                  <p className="font-ea-mono text-[10px] uppercase tracking-[0.18em] text-[#77716e]">Institution</p>
                  <p className="mt-1 text-sm font-semibold text-[#171412]">IIT Bhilai</p>
                </div>
                <div>
                  <p className="font-ea-mono text-[10px] uppercase tracking-[0.18em] text-[#77716e]">B.Tech Period</p>
                  <p className="mt-1 text-sm font-semibold text-[#171412] tabular-nums">{PERSONAL_INFO.academicDates}</p>
                </div>
                <div>
                  <p className="font-ea-mono text-[10px] uppercase tracking-[0.18em] text-[#77716e]">Degree Conferred</p>
                  <p className="mt-1 text-sm font-semibold text-[#ff4829] tabular-nums">{PERSONAL_INFO.degreeConferred}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-[#efe9df] border border-[#171412]/12 rounded-xl p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-[#ff4829]">
                  <BookOpenCheck className="h-4 w-4" />
                  <h3 className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                    Research Trajectory
                  </h3>
                </div>
                <p className="text-base font-semibold text-[#171412]">{RESEARCH_AFFILIATION.lab}</p>
                <p className="font-ea-mono text-xs text-[#77716e] leading-relaxed">{RESEARCH_AFFILIATION.timeline}</p>
                <p className="text-sm text-[#171412]/80 leading-relaxed">
                  Supervisor: {RESEARCH_AFFILIATION.supervisor}. {RESEARCH_AFFILIATION.courseCuration.detail}
                </p>
              </div>

              <div className="bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-7 space-y-3 flex-1">
                <h3 className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff4829]">
                  Beyond Research
                </h3>
                <p className="text-sm sm:text-base text-[#171412]/85 leading-relaxed">
                  Beyond mechanistic interpretability and quantitative finance, I am a published poet, musician, and
                  sportsman (badminton and cricket) drawn to quiet mountain landscapes. I also write songs in Korean,
                  Japanese, and English and enjoy singing K-pop.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
