'use client'

import React from 'react'
import { motion } from 'motion/react'
import { Award, ShieldCheck, Compass } from 'lucide-react'
import { ACADEMIC_SERVICE, ACHIEVEMENTS, CAMPUS_LEADERSHIP } from '@/lib/portfolio-data'

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 md:py-28 border-b border-[#171412]/10 bg-[#efe9df]/55 text-[#171412]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pb-8 border-b border-[#171412]/15">
            <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77716e]">
              06 <span className="text-[#ff4829]">/</span> Honors, Academic Service &amp; Leadership
            </p>
            <h2 className="mt-3 font-ea-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase">
              Recognition &amp; Stewardship
            </h2>
          </div>

          {/* Academic Service & Campus Leadership Band */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 bg-[#171412] text-[#f6f4f0] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 font-ea-mono text-[11px] uppercase tracking-[0.18em] text-[#ff4829]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Academic Service</span>
                </div>
                {ACADEMIC_SERVICE.map(item => (
                  <div key={item.venue} className="mt-5 space-y-2">
                    <h3 className="font-ea-display text-2xl font-bold text-[#f6f4f0]">{item.role}</h3>
                    <p className="font-ea-mono text-xs text-[#ff4829] uppercase tracking-[0.12em]">{item.venue}</p>
                    <p className="text-sm text-[#f6f4f0]/80 leading-relaxed pt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
              <p className="font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#f6f4f0]/50 border-t border-[#f6f4f0]/15 pt-4">
                Peer Review &amp; Community Service
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2 font-ea-mono text-[11px] uppercase tracking-[0.18em] text-[#ff4829] pb-4 border-b border-[#171412]/10">
                <Compass className="h-4 w-4" />
                <span>Campus Leadership · IIT Bhilai</span>
              </div>
              <div className="flex-1 flex flex-col divide-y divide-[#171412]/10">
                {CAMPUS_LEADERSHIP.map(lead => (
                  <div key={lead.organization} className="flex-1 py-4 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 content-center">
                    <div className="sm:col-span-5">
                      <p className="font-ea-display font-bold text-base text-[#171412]">{lead.role}</p>
                      <p className="font-ea-mono text-[11px] uppercase tracking-[0.12em] text-[#77716e] mt-0.5">
                        {lead.organization}
                      </p>
                    </div>
                    <p className="sm:col-span-7 text-sm text-[#171412]/80 leading-relaxed">{lead.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Honors Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#fbf9f5] border border-[#171412]/12 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#171412]/30 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#171412]/10">
                    <span className="font-ea-mono text-[11px] uppercase tracking-[0.16em] text-[#ff4829] font-semibold">
                      {String(idx + 1).padStart(2, '0')} · {item.category}
                    </span>
                    <Award className="h-4 w-4 text-[#77716e]" />
                  </div>
                  <h3 className="font-ea-display text-lg font-bold leading-snug text-[#171412]">{item.title}</h3>
                  <p className="font-ea-mono text-xs font-medium text-[#77716e]">{item.highlight}</p>
                  <p className="text-sm text-[#171412]/80 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
