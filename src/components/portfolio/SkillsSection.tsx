'use client'

import React from 'react'
import { motion } from 'motion/react'
import { Code2, BrainCircuit, Database, Layers } from 'lucide-react'
import { SKILLS } from '@/lib/portfolio-data'
import { ConceptNetwork } from './ConceptNetwork'

const SKILL_CATEGORIES = [
  { id: 'programming', index: '01', label: 'Languages & Querying', level: 'Core', icon: Code2, items: SKILLS.programming },
  {
    id: 'ai_ml',
    index: '02',
    label: 'AI Safety, Steering & ML',
    level: 'Research Specialization',
    icon: BrainCircuit,
    items: SKILLS.ai_ml,
  },
  { id: 'data_tools', index: '03', label: 'Data & Research Tooling', level: 'Proficient', icon: Database, items: SKILLS.data_tools },
  { id: 'frameworks', index: '04', label: 'Quant & Systems Stack', level: 'Proficient', icon: Layers, items: SKILLS.frameworks },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-28 border-b border-[#171412]/10 bg-[#f6f4f0] text-[#171412]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171412]/15">
            <div className="max-w-2xl">
              <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77716e]">
                05 <span className="text-[#ff4829]">/</span> Capabilities &amp; Tooling
              </p>
              <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
                Technical Index
              </h2>
              <p className="mt-3 text-base text-[#77716e]">
                A technical stack spanning inference-time activation steering, reinforcement learning, OCR pipelines,
                and quantitative alpha modeling.
              </p>
            </div>
          </div>

          <ConceptNetwork />

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map(cat => (
              <div
                key={cat.id}
                className="bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#171412]/10">
                    <div className="flex items-center gap-3">
                      <cat.icon className="h-5 w-5 text-[#ff4829]" />
                      <h3 className="font-ea-display text-lg sm:text-xl font-bold text-[#171412]">{cat.label}</h3>
                    </div>
                    <span className="font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#77716e]">
                      {cat.index} · {cat.level}
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {cat.items.map(item => (
                      <li key={item} className="text-sm text-[#171412]/85 flex items-baseline gap-2">
                        <span aria-hidden className="text-[#ff4829] font-ea-mono text-xs">
                          /
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
