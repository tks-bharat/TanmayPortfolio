'use client'

import React, { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { PERSONAL_INFO } from '@/lib/portfolio-data'
import { useToast } from '@/hooks/use-toast'

export function Footer() {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopied(true)
      toast({
        title: 'Email copied',
        description: `${PERSONAL_INFO.email} copied to your clipboard.`,
      })
      window.setTimeout(() => setCopied(false), 2200)
    } catch (error) {
      console.error('Failed to copy email address:', error)
      toast({
        variant: 'destructive',
        title: 'Copy unavailable',
        description: `Please reach out directly at ${PERSONAL_INFO.email}.`,
      })
    }
  }

  return (
    <footer id="contact" className="bg-[#171412] text-[#f6f4f0] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#f6f4f0]/15 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff4829]">
              08 / Colophon &amp; Direct Correspondence
            </p>
            <h2 className="font-ea-display text-3xl sm:text-5xl font-black tracking-tight uppercase leading-[0.95]">
              {PERSONAL_INFO.name}
            </h2>
            <p className="text-sm sm:text-base text-[#f6f4f0]/75 max-w-xl leading-relaxed">
              {PERSONAL_INFO.degree} · {PERSONAL_INFO.institution}. Open to research collaborations in AI safety,
              activation steering, multi-agent systems, and quantitative finance.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2.5 px-5 h-11 rounded-full bg-[#ff4829] text-[#f6f4f0] font-ea-mono text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#ff5f44] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6f4f0]"
              >
                <Mail className="h-4 w-4" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 h-11 rounded-full border border-[#f6f4f0]/25 text-[#f6f4f0] font-ea-mono text-xs uppercase tracking-[0.1em] hover:border-[#f6f4f0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]"
                aria-label="Copy email address"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#ff4829]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 font-ea-mono text-xs uppercase tracking-[0.14em]">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#f6f4f0]/80 hover:text-[#ff4829] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden className="text-[#ff4829]">
                /
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#f6f4f0]/80 hover:text-[#ff4829] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden className="text-[#ff4829]">
                /
              </span>
              <a
                href={PERSONAL_INFO.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#f6f4f0]/80 hover:text-[#ff4829] transition-colors"
              >
                <span>ORCID</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#f6f4f0]/55">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.name} · {PERSONAL_INFO.location}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#f6f4f0]/80 hover:text-[#ff4829] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}