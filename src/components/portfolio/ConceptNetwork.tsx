'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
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
import { PROJECTS, WORK_EXPERIENCE } from '@/lib/portfolio-data'

type ConceptLink =
  | { pub: keyof typeof PUB_LABELS; note?: string }
  | { project: string }
  | { experience: string }
  | { label: string; href: string }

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

// Short publication labels; ids must match PUBLICATIONS so the anchors resolve.
const PUB_LABELS = {
  'pakdd-2026': 'Disentangling Style & Semantics · PAKDD 2026',
  'eacl-2027-demo': 'Persuasion Dynamics Workbench · EACL 2027',
  'ieee-tkde': 'KG-Gated Defactualization · IEEE TKDE preprint',
  'dc-grpo-tmlr': 'The Weight of Consensus · DC-GRPO (TMLR)',
  'iitd-aamas-posters': 'Who Gets a Voice? · AAMAS 2027 Workshops',
} as const

function resolveLink(link: ConceptLink): { label: string; href: string } {
  if ('pub' in link) {
    const base = PUB_LABELS[link.pub]
    return { label: link.note ? `${link.note} · ${base.split(' · ').slice(1).join(' · ')}` : base, href: `#pub-${link.pub}` }
  }
  if ('project' in link) {
    const project = PROJECTS.find(p => p.id === link.project)
    return { label: project?.title ?? link.project, href: `#project-${link.project}` }
  }
  if ('experience' in link) {
    const job = WORK_EXPERIENCE.find(e => e.company.includes(link.experience))
    const company = job ? job.company.split(' (')[0].split(' · ')[0] : link.experience
    return { label: job ? `${job.role} · ${company}` : link.experience, href: '#experience' }
  }
  return link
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
      { pub: 'eacl-2027-demo' },
      { pub: 'iitd-aamas-posters' },
      { project: 'veritaserum' },
    ],
  },
  {
    id: 'governance',
    label: 'AI governance',
    x: 36,
    y: 12,
    summary: 'Accountability and standing for autonomous agents, plus AI policy work.',
    links: [
      { pub: 'iitd-aamas-posters' },
      { label: 'Reviewer · Amazon Trusted AI Symposium 2027', href: '#achievements' },
      { label: 'MeitY Ministerial Nominee & Delegate', href: '#achievements' },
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
      { pub: 'pakdd-2026' },
      { project: 'sacas' },
      { project: 'veritaserum' },
      { label: 'Institute Course Curation — ‘AI/ML Safety’', href: '#about' },
      { label: 'BlueDot Impact Technical AI Safety Cohort', href: '#achievements' },
    ],
  },
  {
    id: 'interpretability',
    label: 'Interpretability',
    x: 86,
    y: 12,
    summary: 'Looking inside the residual stream to see what steering changes.',
    links: [
      { project: 'sacas' },
      { pub: 'ieee-tkde' },
      { label: 'BlueDot Impact Technical AI Safety Cohort', href: '#achievements' },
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
      { pub: 'dc-grpo-tmlr', note: 'Reward-validity gate' },
      { project: 'news-visualization' },
      { label: 'Program Committee Member · WSDM 2027', href: '#achievements' },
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
      { pub: 'pakdd-2026' },
      { pub: 'ieee-tkde' },
      { project: 'sacas' },
    ],
  },
  {
    id: 'uncertainty',
    label: 'Uncertainty',
    x: 84,
    y: 38,
    summary: 'Knowing when a model, or a market signal, should not be trusted.',
    links: [
      { pub: 'dc-grpo-tmlr', note: 'S3E consensus weighting' },
      { project: 'sacas' },
      { experience: 'PredictRAM' },
    ],
  },
  {
    id: 'vision',
    label: 'Vision & OCR',
    x: 10,
    y: 64,
    summary: 'Applied computer vision, from OCR grading to medical imaging.',
    links: [
      { experience: 'Mega Forte' },
      { project: 'xray-prediction' },
      { project: 'asl-recognition' },
      { project: 'highway-watch' },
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
      { pub: 'dc-grpo-tmlr' },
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
      { pub: 'pakdd-2026' },
      { pub: 'ieee-tkde' },
      { project: 'sacas' },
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
      { experience: 'WorldQuant' },
      { experience: 'PredictRAM' },
      { project: 'gst-analytics' },
    ],
  },
  {
    id: 'low-resource',
    label: 'Low-resource MT',
    x: 24,
    y: 88,
    summary: 'Translation for languages with very little data, like Tibetan.',
    links: [{ pub: 'dc-grpo-tmlr', note: 'English→Tibetan study' }],
  },
  {
    id: 'retrieval',
    label: 'Retrieval',
    x: 50,
    y: 88,
    summary: 'Finding the right document fast: dense indexes and rerankers.',
    links: [{ project: 'writing-helper' }],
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

function neighborsOf(id: string): Set<string> {
  return new Set(EDGES.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : [])))
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

export function ConceptNetwork() {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [size, setSize] = useState({ w: 1000, h: 440 })
  const canvasRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) setSize({ w: width, h: height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const focus = hovered ?? selected
  const neighborList = useMemo(() => (focus ? [...neighborsOf(focus)] : []), [focus])
  const active = selected ? BY_ID[selected] : null
  const px = (c: Concept) => ({ x: (c.x / 100) * size.w, y: (c.y / 100) * size.h })

  const nodeState = (id: string) => {
    if (!focus) return 'idle'
    if (id === focus) return 'focus'
    return neighborList.includes(id) ? 'near' : 'dim'
  }

  const toggle = (id: string) => setSelected(prev => (prev === id ? null : id))

  const renderNode = (c: Concept, positioned: boolean) => {
    const state = nodeState(c.id)
    const primary = Boolean(c.icon)
    const Icon = c.icon
    const order = neighborList.indexOf(c.id)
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
        style={{
          ...(positioned ? { left: `${c.x}%`, top: `${c.y}%` } : {}),
          // Neighbours light up one after another, as the signal reaches them.
          transitionDelay: state === 'near' ? `${180 + order * 70}ms` : '0ms',
        }}
        className={[
          positioned ? 'absolute -translate-x-1/2 -translate-y-1/2' : 'relative',
          'inline-flex items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-sm sm:text-base transition-all duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]',
          primary
            ? 'bg-[#fbf9f5] border border-[#171412] text-[#171412] font-medium'
            : 'bg-[#f6f4f0] border border-[#171412]/15 text-[#77716e]',
          state === 'focus' ? '!bg-[#171412] !text-[#f6f4f0] !border-[#171412] shadow-lg scale-105 z-20' : 'z-10',
          state === 'near' ? '!border-[#ff4829] !text-[#171412] !bg-[#fbf9f5] scale-[1.03] shadow-[0_0_0_3px_rgba(255,72,41,0.12)]' : '',
          state === 'dim' ? 'opacity-35' : '',
        ].join(' ')}
      >
        {state === 'focus' && (
          <span aria-hidden className="cn-ripple pointer-events-none absolute inset-0 border-2 border-[#ff4829]" />
        )}
        {Icon && <Icon className="h-4 w-4 text-[#ff4829]" />}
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
          Hover or click a concept to trace its links
        </p>
      </div>

      {/* Desktop: positioned graph */}
      <div ref={canvasRef} className="relative hidden lg:block h-[440px] mt-6">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${size.w} ${size.h}`}
          aria-hidden
        >
          {EDGES.map(([a, b]) => {
            const from = px(BY_ID[a])
            const to = px(BY_ID[b])
            const lit = focus !== null && (a === focus || b === focus)
            return (
              <line
                key={`${a}-${b}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#171412"
                strokeOpacity={lit ? 0 : focus ? 0.07 : 0.28}
                strokeWidth={1}
                strokeDasharray="3 6"
                className="cn-flow transition-[stroke-opacity] duration-300"
              />
            )
          })}

          {focus && (
            <g key={focus}>
              {neighborList.map((id, i) => {
                const from = px(BY_ID[focus])
                const to = px(BY_ID[id])
                const path = `M ${from.x} ${from.y} L ${to.x} ${to.y}`
                return (
                  <g key={id}>
                    <path
                      d={path}
                      pathLength={1}
                      fill="none"
                      stroke="#ff4829"
                      strokeWidth={1.75}
                      className="cn-draw"
                      style={{ animationDelay: `${i * 70}ms` }}
                    />
                    {!reducedMotion && (
                      <>
                        <circle r={7} fill="#ff4829" opacity={0.18}>
                          <animateMotion
                            dur="1.6s"
                            begin={`${0.35 + i * 0.12}s`}
                            repeatCount="indefinite"
                            path={path}
                          />
                        </circle>
                        <circle r={3} fill="#ff4829">
                          <animateMotion
                            dur="1.6s"
                            begin={`${0.35 + i * 0.12}s`}
                            repeatCount="indefinite"
                            path={path}
                          />
                        </circle>
                      </>
                    )}
                  </g>
                )
              })}
            </g>
          )}
        </svg>
        {CONCEPTS.map(c => renderNode(c, true))}
      </div>

      {/* Mobile & tablet: wrapped chips */}
      <div className="lg:hidden mt-5 flex flex-wrap gap-2.5">{CONCEPTS.map(c => renderNode(c, false))}</div>

      <div className="mt-6 pt-5 border-t border-[#171412]/10 min-h-[132px]" aria-live="polite">
        {active ? (
          <div key={active.id} className="cn-panel grid grid-cols-1 lg:grid-cols-12 gap-5">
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
              {active.links.map(resolveLink).map((link, i) => {
                const external = link.href.startsWith('http')
                return (
                  <li key={link.label + link.href} className="cn-panel" style={{ animationDelay: `${i * 50}ms` }}>
                    <a
                      href={link.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-3 h-full px-4 py-3 rounded-lg border border-[#171412]/12 bg-[#fbf9f5] text-sm text-[#171412] hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#ff4829] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-[#77716e]">
            Each box is a research concept. Boxes with icons are my core areas; lighter ones are related areas. Pick
            one to see the papers, projects, and roles behind it.
          </p>
        )}
      </div>
    </div>
  )
}
