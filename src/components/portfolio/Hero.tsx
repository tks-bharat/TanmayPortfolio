'use client'

import { useEffect, useState } from 'react'
import { Elias, type EliasBook } from '@/components/ui/elias-author-hero'
import { PERSONAL_INFO } from '@/lib/portfolio-data'

const RESEARCH_BOOKS: EliasBook[] = [
  {
    label: 'PAKDD 2026 · Springer LNCS',
    title: 'KG-Guided Steering',
    coverLines: ['KG-Guided', 'Steering'],
    topics: ['Activation Steering', 'Hong Kong'],
    art: 'sunrise',
    colors: { cover: '#171412', type: '#fbf9f5', spine: '#ff4829' },
    chapter: 'LNCS 16600 · pp. 590–602',
    chapterTitle: 'Disentangling Style & Semantics',
    text: 'Reduced entity hallucination from 0.90 to 0.35 in ablations via knowledge-graph activation steering while reporting null stylometric shifts.',
  },
  {
    label: 'EACL 2027 · Accepted',
    title: 'Persuasion Dynamics',
    coverLines: ['Persuasion', 'Dynamics'],
    topics: ['Multi-Agent LLMs', 'System Demo'],
    art: 'sunrise',
    colors: { cover: '#3a1f1a', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'System Demonstrations Track',
    chapterTitle: 'Persuasion Dynamics Workbench',
    text: 'Sole-authored open-source workbench tracking stance shifts, concessions, and rhetoric across 150 multi-agent LLM debates (900 turns).',
  },
  {
    label: 'IEEE TKDE · Preprint',
    title: 'KG-Gated DSR',
    coverLines: ['KG-Gated', 'DSR'],
    topics: ['Agentic AI', 'Zero Leakage'],
    art: 'lamp',
    colors: { cover: '#233029', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'arXiv:2608.20393',
    chapterTitle: 'Fact-Preserving Style Control',
    text: 'Defactualize–Steer–Rehydrate gating evaluated across 6 LLaMA models and 1,200 generations with zero placeholder leakage.',
  },
  {
    label: 'TMLR · Under Review',
    title: 'DC-GRPO',
    coverLines: ['Weight of', 'Consensus'],
    topics: ['GRPO / S3E', 'Reward Audit'],
    art: 'path',
    colors: { cover: '#282238', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'Qwen2.5-3B · MATRA Lab',
    chapterTitle: 'The Weight of Consensus',
    text: 'Consensus-weighted GRPO matches GRPO on a valid reward. A reward-validity gate and a run-integrity audit caught 16 of 28 runs silently reset to their starting weights.',
  },
  {
    label: 'Independent · 2026',
    title: 'SACAS Steering',
    coverLines: ['Risk-Aware', 'SACAS'],
    topics: ['Llama-3.1-8B', '1.000 F1'],
    art: 'days',
    colors: { cover: '#182b36', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'Selective Prediction',
    chapterTitle: 'Semantic Risk Conditioning',
    text: 'Semantic graph-conditioned risk-aware activation steering achieving 1.000 relational F1 at 41% coverage versus 0.411 full-set F1.',
  },
]

const FIELD_NOTES = [
  'Reducing entity hallucinations from 0.90 to 0.35 with Knowledge-Graph-guided activation steering — PAKDD 2026, Hong Kong.',
  'Validating 1,200 LLaMA generations across 6 models with zero placeholder leakage in Defactualize–Steer–Rehydrate pipelines.',
  'Ranking #1 at PredictRAM (9.25/10 across 20 SEBI reports) and modeling market regimes at 2.202 Sharpe across 20 years of OHLCV data.',
  'Auditing reward validity and run integrity for DC-GRPO (TMLR, under review) and placing top 20% globally in WorldQuant IQC among 73,436 participants.',
]

export function Hero() {
  const [capture, setCapture] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('capture') === '1') {
      setCapture(true)
    }
  }, [])

  return (
    <Elias
      brand={{ name: 'TANMAY', href: '#top' }}
      navStatus={{ label: 'IIT Bhilai ’26', detail: 'MATRA Lab' }}
      navLinks={{
        left: [
          { label: 'About', href: '#about' },
          { label: 'Research', href: '#publications' },
        ],
        right: [
          { label: 'Work', href: '#experience' },
          { label: 'Projects', href: '#projects' },
        ],
      }}
      navCta={{ label: 'Contact', href: '#contact' }}
      name={{ first: 'Tanmay', last: 'Kumar Shrivastava' }}
      intro={{
        roles: ['AI Safety & NLP', 'Quant Research', 'IIT Bhilai'],
        headline: ['Disentangling truth', 'inside neural models', 'and financial markets.'],
        description:
          'B.Tech in Data Science & AI at IIT Bhilai (2022–2026). Researcher at MATRA Lab, PAKDD 2026 & EACL 2027 author, and WorldQuant BRAIN Quantitative Consultant.',
      }}
      portrait={{
        src: '/assets/tanmay-portrait.png',
        alt: 'Tanmay Kumar Shrivastava speaking at the International Quant Championship podium',
        width: 1000,
        height: 941,
      }}
      books={RESEARCH_BOOKS}
      bookCard={{
        href: '#publications',
        open: 'Open monograph',
        close: 'Close and advance monograph',
        folio: '01',
      }}
      letter={{
        eyebrow: 'Field Notes · IIT Bhilai',
        greeting: 'Note from the workbench,',
        stamp: 'Verified\nOutput',
        postmark: 'IIT Bhilai',
        seal: 'T',
        sealing: 'Archiving note',
        messages: FIELD_NOTES,
        counter: 'Note',
      }}
      socialLinks={[
        { label: 'LinkedIn', href: PERSONAL_INFO.linkedin },
        { label: 'GitHub', href: PERSONAL_INFO.github },
        { label: 'ORCID', href: PERSONAL_INFO.orcid },
        { label: 'Email', href: `mailto:${PERSONAL_INFO.email}` },
      ]}
      reducedMotion={capture ? true : undefined}
    />
  )
}
