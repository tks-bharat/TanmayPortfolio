'use client'

import React from 'react'
import { motion } from 'motion/react'
import { BookOpen, ArrowUpRight, GraduationCap } from 'lucide-react'
import { PUBLICATIONS, RESEARCH_AFFILIATION } from '@/lib/portfolio-data'

function getLinkLabel(url: string) {
  if (url.includes('springer.com')) return 'Read on Springer'
  if (url.includes('arxiv.org')) return 'Read on arXiv'
  if (url.includes('ieee.org')) return 'Read on IEEE Xplore'
  if (url.includes('github.io')) return 'View Project Page'
  if (url.includes('github.com')) return 'View on GitHub'
  return 'Read Manuscript'
}

export function PublicationsSection() {
  return (
    <section id="publications" className="py-20 md:py-28 border-b border-[#171412]/10 bg-[#efe9df]/55 text-[#171412]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171412]/15">
            <div>
              <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77716e]">
                02 <span className="text-[#ff4829]">/</span> Research Experience &amp; Publications
              </p>
              <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
                Publications &amp; Manuscripts
              </h2>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#77716e]">
              <BookOpen className="h-4 w-4 text-[#ff4829] shrink-0" />
              <span>
                {RESEARCH_AFFILIATION.lab} · Supervised by{' '}
                <strong className="font-semibold text-[#171412]">{RESEARCH_AFFILIATION.supervisor}</strong>
              </span>
            </div>
          </div>

          <div className="mt-8 bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-ea-mono text-[11px] uppercase tracking-[0.16em] text-[#ff4829]">
                <GraduationCap className="h-4 w-4" />
                <span>{RESEARCH_AFFILIATION.courseCuration.title}</span>
              </div>
              <p className="text-sm sm:text-base text-[#171412]/85">
                {RESEARCH_AFFILIATION.courseCuration.detail}
              </p>
            </div>
            <span className="font-ea-mono text-xs text-[#77716e] shrink-0 tabular-nums">
              Aug 2025 – Present
            </span>
          </div>

          <div className="mt-10 space-y-6">
            {PUBLICATIONS.map((pub, index) => (
              <article
                key={pub.id}
                id={`pub-${pub.id}`}
                className="scroll-mt-28 group bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-8 hover:border-[#171412]/35 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-2 flex lg:flex-col justify-between gap-2">
                    <span className="font-ea-display text-3xl sm:text-4xl font-black text-[#ff4829] tabular-nums leading-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="lg:mt-4">
                      <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171412] tabular-nums">
                        {pub.date}
                      </p>
                      <p className="font-ea-mono text-[11px] uppercase tracking-[0.12em] text-[#77716e] mt-1">
                        {pub.status}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-3">
                    <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff4829]">
                      {pub.venue}
                    </p>
                    <h3 className="font-ea-display text-xl sm:text-2xl font-bold leading-snug text-[#171412]">
                      {pub.title}
                    </h3>
                    <p className="text-sm font-medium text-[#77716e]">{pub.authors}</p>
                    <p className="text-sm sm:text-base text-[#171412]/85 leading-relaxed pt-1">{pub.abstract}</p>
                    <p className="font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#77716e] pt-2">
                      {pub.tags.join('  ·  ')}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4 lg:h-full">
                    <div className="w-full lg:text-right bg-[#efe9df] border border-[#171412]/10 rounded-lg p-3.5">
                      <p className="font-ea-mono text-[10px] uppercase tracking-[0.16em] text-[#77716e]">
                        Key Result
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#171412]">{pub.highlight}</p>
                      {pub.doiOrId && (
                        <p className="mt-1 font-ea-mono text-[11px] text-[#77716e] break-all">{pub.doiOrId}</p>
                      )}
                    </div>

                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start lg:self-end px-4 h-10 rounded-full border border-[#171412]/30 text-[#171412] font-ea-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#171412] hover:text-[#f6f4f0] hover:border-[#171412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]"
                      >
                        <span>{getLinkLabel(pub.link)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#ff4829]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
