'use client'

import React, { useState } from 'react'
import { motion } from 'motion/react'
import { EXTERNSHIPS, WORK_EXPERIENCE, type ExperienceItem } from '@/lib/portfolio-data'

type FilterKey = 'all' | 'quant' | 'engineering' | 'externship'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Roles' },
  { key: 'quant', label: 'Quant & Finance' },
  { key: 'engineering', label: 'Engineering & STEM' },
  { key: 'externship', label: 'Externships' },
]

const CATEGORY_LABEL: Record<ExperienceItem['category'], string> = {
  quant: 'Quant & Finance',
  engineering: 'Engineering & STEM',
  externship: 'Externship',
}

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterKey>('all')

  const allItems: ExperienceItem[] = [...WORK_EXPERIENCE, ...EXTERNSHIPS]
  const visibleItems = filter === 'all' ? allItems : allItems.filter(item => item.category === filter)

  return (
    <section id="experience" className="py-20 md:py-28 border-b border-[#171412]/10 bg-[#f6f4f0] text-[#171412]">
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
                03 <span className="text-[#ff4829]">/</span> Quantitative &amp; Engineering Experience
              </p>
              <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
                Industry &amp; Field Ledger
              </h2>
            </div>

            <div className="flex flex-wrap gap-6" role="tablist" aria-label="Experience track filter">
              {FILTERS.map(tab => {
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

          <div className="divide-y divide-[#171412]/12 mt-2">
            {visibleItems.map((item, idx) => (
              <div
                key={`${item.company}-${item.role}-${idx}`}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 space-y-1.5">
                  <p className="font-ea-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#171412] tabular-nums">
                    {item.period}
                  </p>
                  <p className="font-ea-mono text-[11px] uppercase tracking-[0.16em] text-[#ff4829]">
                    {CATEGORY_LABEL[item.category]}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <div>
                    <h3 className="font-ea-display text-xl sm:text-2xl font-bold text-[#171412]">{item.role}</h3>
                    <p className="text-sm font-semibold text-[#77716e] mt-0.5">{item.company}</p>
                  </div>
                  <p className="text-sm sm:text-base text-[#171412]/80 leading-relaxed">{item.description}</p>
                  <ul className="space-y-2 pt-1">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-sm text-[#171412]/85 leading-relaxed flex gap-2.5">
                        <span aria-hidden className="text-[#ff4829] font-bold select-none">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  {item.metric && (
                    <div className="inline-block lg:block bg-[#fbf9f5] border border-[#171412]/12 rounded-lg px-4 py-3">
                      <p className="font-ea-mono text-[10px] uppercase tracking-[0.16em] text-[#77716e]">
                        Measured Impact
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#171412]">{item.metric}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}