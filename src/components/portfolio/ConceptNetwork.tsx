'use client'

import React, { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Bot,
  FlaskConical,
  LineChart,
  MoveUpRight,
  Network,
  Repeat2,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

type ConceptLink = { label: string; href: string }

type Concept = {
  id: string
  label: string
  icon?: LucideIcon
  // Center of the node in % of the desktop canvas.
  x: number
  y: number
  summary: string
  links: ConceptLink[]
}

const CONCEPTS: Concept[] = [
  {
    id: 'multi-agent',
    label: 'Multi-agent systems',
    icon: Bot,
    x: 12,
    y: 12,
    summary: 'How groups of LLM agents argue, persuade, and share responsibility.',
    links: [
      { label: 'Persuasion Dynamics Workbench · EACL 2027', href: '#pub-eacl-2027-demo' },
      { label: 'Contestable Standing & Causal Liability posters', href: '#pub-iitd-aamas-posters' },
      { label: 'veri-TA-serum: Deception Mirror AI', href: '#project-veritaserum' },
    ],
  },
  {
    id: 'governance',
    label: 'AI governance',
    x: 36,
    y: 12,
    summary: 'Accountability and standing for autonomous agents, plus AI policy work.',
    links: [
      { label: 'Contestable Standing & Causal Liability posters', href: '#pub-iitd-aamas-posters' },
      { label: 'Reviewer · Amazon Trusted AI Symposium 2027', href: '#achievements' },
      { label: 'MeitY delegate · India AI Impact Summit', href: '#achievements' },
    ],
  },
  {
    id: 'safety',
    label: 'LLM safety',
    icon: ShieldCheck,
    x: 60,
    y: 12,
    summary: 'Reducing hallucination, checking deception, and teaching AI safety.',
    links: [
      { label: 'KG-guided steering · PAKDD 2026', href: '#pub-pakdd-2026' },
      { label: 'SACAS: risk-aware activation steering', href: '#project-sacas' },
      { label: 'veri-TA-serum: Deception Mirror AI', href: '#project-veritaserum' },
      { label: 'AI/ML Safety course curation · IIT Bhilai', href: '#about' },
      { label: 'BlueDot Technical AI Safety cohort', href: '#achievements' },
    ],
  },
  {
    id: 'interpretability',
    label: 'Interpretability',
    x: 86,
    y: 12,
    summary: 'Looking inside the residual stream to see what steering changes.',
    links: [
      { label: 'SACAS: risk-aware activation steering', href: '#project-sacas' },
      { label: 'KG-gated defactualization · IEEE TKDE', href: '#pub-ieee-tkde' },
      { label: 'BlueDot Technical AI Safety cohort', href: '#achievements' },
    ],
  },
  {
    id: 'evaluation',
    label: 'LLM evaluation',
    icon: FlaskConical,
    x: 22,
    y: 38,
    summary: 'Checking that metrics and rewards measure what they claim to measure.',
    links: [
      { label: 'Reward-validity gate · DC-GRPO (TMLR)', href: '#pub-dc-grpo-tmlr' },
      { label: 'Broadcast News Repetition Analysis', href: '#project-news-visualization' },
      { label: 'Program Committee · WSDM 2027', href: '#achievements' },
    ],
  },
  {
    id: 'steering',
    label: 'Activation steering',
    icon: MoveUpRight,
    x: 56,
    y: 38,
    summary: 'Changing model behaviour at inference time without retraining.',
    links: [
      { label: 'KG-guided steering · PAKDD 2026', href: '#pub-pakdd-2026' },
      { label: 'KG-gated defactualization · IEEE TKDE', href: '#pub-ieee-tkde' },
      { label: 'SACAS: risk-aware activation steering', href: '#project-sacas' },
    ],
  },
  {
    id: 'uncertainty',
    label: 'Uncertainty',
    x: 84,
    y: 38,
    summary: 'Knowing when a model, or a market signal, should not be trusted.',
    links: [
      { label: 'S3E consensus weighting · DC-GRPO (TMLR)', href: '#pub-dc-grpo-tmlr' },
      { label: 'SACAS selective prediction (41% coverage)', href: '#project-sacas' },
      { label: 'Market regime detection · PredictRAM', href: '#experience' },
    ],
  },
  {
    id: 'vision',
    label: 'Vision & OCR',
    x: 10,
    y: 64,
    summary: 'Applied computer vision, from OCR grading to medical imaging.',
    links: [
      { label: 'TanmayOCR · Mega Forte (Singapore)', href: '#experience' },
      { label: '33GB Chest X-Ray Disease Prediction', href: '#project-xray-prediction' },
      { label: 'American Sign Language Recognition CNN', href: '#project-asl-recognition' },
      { label: 'Intelligent Highway Watch (Night-Time)', href: '#project-highway-watch' },
    ],
  },
  {
    id: 'rl',
    label: 'RL & GRPO',
    icon: Repeat2,
    x: 34,
    y: 64,
    summary: 'Post-training LLMs with group-relative policy optimization.',
    links: [
      { label: 'The Weight of Consensus · DC-GRPO (TMLR)', href: '#pub-dc-grpo-tmlr' },
      { label: 'DC-GRPO project page', href: 'https://tks-bharat.github.io/DC-GRPO/' },
    ],
  },
  {
    id: 'kg',
    label: 'Knowledge graphs',
    icon: Network,
    x: 60,
    y: 64,
    summary: 'Grounding generation in structured facts to keep entities correct.',
    links: [
      { label: 'KG-guided steering · PAKDD 2026', href: '#pub-pakdd-2026' },
      { label: 'KG-gated defactualization · IEEE TKDE', href: '#pub-ieee-tkde' },
      { label: 'SACAS: risk-aware activation steering', href: '#project-sacas' },
    ],
  },
  {
    id: 'quant',
    label: 'Quant research',
    icon: LineChart,
    x: 86,
    y: 64,
    summary: 'Market-neutral alpha signals and regime models, tested with care.',
    links: [
      { label: 'Quantitative Research Consultant · WorldQuant BRAIN', href: '#experience' },
      { label: '#1 Research Associate · PredictRAM (2.202 Sharpe)', href: '#experience' },
      { label: 'GST irregular transaction detection', href: '#project-gst-analytics' },
    ],
  },
  {
    id: 'low-resource',
    label: 'Low-resource MT',
    x: 24,
    y: 88,
    summary: 'Translation for languages with very little data, like Tibetan.',
    links: [{ label: 'English→Tibetan study · DC-GRPO (TMLR)', href: '#pub-dc-grpo-tmlr' }],
  },
  {
    id: 'retrieval',
    label: 'Retrieval',
    x: 50,
    y: 88,
    summary: 'Finding the right document fast: dense indexes and rerankers.',
    links: [{ label: 'Intelligent Helper in Writing Problems', href: '#project-writing-helper' }],
  },
]

const EDGES: [string, string][] = [
  ['multi-agent', 'governance'],
  ['multi-agent', 'evaluation'],
  ['governance', 'safety'],
  ['safety', 'interpretability'],
  ['safety', 'steering'],
  ['safety', 'evaluation'],
  ['interpretability', 'steering'],
  ['steering', 'uncertainty'],
  ['steering', 'kg'],
  ['evaluation', 'rl'],
  ['evaluation', 'vision'],
  ['evaluation', 'kg'],
  ['rl', 'uncertainty'],
  ['rl', 'low-resource'],
  ['uncertainty', 'quant'],
  ['kg', 'retrieval'],
  ['vision', 'retrieval'],
]

const BY_ID = Object.fromEntries(CONCEPTS.map(c => [c.id, c])) as Record<string, Concept>

function neighborsOf(id: string) {
  return new Set(EDGES.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : [])))
}

export function ConceptNetwork() {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  const focus = hovered ?? selected
  const neighbors = useMemo(() => (focus ? neighborsOf(focus) : new Set<string>()), [focus])
  const active = selected ? BY_ID[selected] : null

  const nodeState = (id: string) => {
    if (!focus) return 'idle'
    if (id === focus) return 'focus'
    return neighbors.has(id) ? 'near' : 'dim'
  }

  const toggle = (id: string) => setSelected(prev => (prev === id ? null : id))

  const renderNode = (c: Concept, positioned: boolean) => {
    const state = nodeState(c.id)
    const primary = Boolean(c.icon)
    const Icon = c.icon
    return (
      <button
        key={c.id}
        type="button"
        onClick={() => toggle(c.id)}
        onMouseEnter={() => setHovered(c.id)}
        onMouseLeave={() => setHovered(null)}
        onFocus={() => setHovered(c.id)}
        onBlur={() => setHovered(null)}
        aria-pressed={selected === c.id}
        style={positioned ? { left: `${c.x}%`, top: `${c.y}%` } : undefined}
        className={[
          positioned ? 'absolute -translate-x-1/2 -translate-y-1/2' : '',
          'inline-flex items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-sm sm:text-base transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]',
          primary
            ? 'bg-[#fbf9f5] border border-[#171412] text-[#171412] font-medium'
            : 'bg-[#f6f4f0] border border-[#171412]/15 text-[#77716e]',
          state === 'focus' ? '!bg-[#171412] !text-[#f6f4f0] !border-[#171412] shadow-lg scale-105 z-10' : '',
          state === 'near' ? '!border-[#ff4829] !text-[#171412]' : '',
          state === 'dim' ? 'opacity-35' : '',
        ].join(' ')}
      >
        {Icon && <Icon className={`h-4 w-4 ${state === 'focus' ? 'text-[#ff4829]' : 'text-[#ff4829]'}`} />}
        <span>{c.label}</span>
      </button>
    )
  }

  return (
    <div className="mt-10 bg-[#fbf9f5]/60 border border-[#171412]/12 rounded-xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#171412]/10">
        <p className="font-ea-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff4829]">
          Research Concept Map
        </p>
        <p className="font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#77716e]">
          Click a concept to see where it shows up
        </p>
      </div>

      {/* Desktop: positioned graph */}
      <div className="relative hidden lg:block h-[440px] mt-6">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {EDGES.map(([a, b]) => {
            const from = BY_ID[a]
            const to = BY_ID[b]
            const lit = focus !== null && (a === focus || b === focus)
            return (
              <line
                key={`${a}-${b}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                vectorEffect="non-scaling-stroke"
                stroke={lit ? '#ff4829' : '#171412'}
                strokeOpacity={lit ? 0.9 : focus ? 0.08 : 0.22}
                strokeWidth={lit ? 1.75 : 1}
                className="transition-all duration-200"
              />
            )
          })}
        </svg>
        {CONCEPTS.map(c => renderNode(c, true))}
      </div>

      {/* Mobile & tablet: wrapped chips */}
      <div className="lg:hidden mt-5 flex flex-wrap gap-2.5">{CONCEPTS.map(c => renderNode(c, false))}</div>

      <div className="mt-6 pt-5 border-t border-[#171412]/10 min-h-[132px]" aria-live="polite">
        {active ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4">
              <p className="font-ea-display text-xl font-bold text-[#171412]">{active.label}</p>
              <p className="mt-1.5 text-sm text-[#171412]/80 leading-relaxed">{active.summary}</p>
              <p className="mt-3 font-ea-mono text-[11px] uppercase tracking-[0.14em] text-[#77716e]">
                Connected to:{' '}
                {[...neighborsOf(active.id)].map((id, i, arr) => (
                  <React.Fragment key={id}>
                    <button
                      type="button"
                      onClick={() => setSelected(id)}
                      className="text-[#ff4829] hover:underline underline-offset-2"
                    >
                      {BY_ID[id].label}
                    </button>
                    {i < arr.length - 1 ? ' · ' : ''}
                  </React.Fragment>
                ))}
              </p>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {active.links.map(link => {
                const external = link.href.startsWith('http')
                return (
                  <li key={link.label + link.href}>
                    <a
                      href={link.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-3 h-full px-4 py-3 rounded-lg border border-[#171412]/12 bg-[#fbf9f5] text-sm text-[#171412] hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#ff4829]" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-[#77716e]">
            Each box is a research concept. Boxed concepts with icons are my core areas; lighter ones are related
            areas. Pick one to see the papers, projects, and roles behind it.
          </p>
        )}
      </div>
    </div>
  )
}
