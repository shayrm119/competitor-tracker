import { Competitor, Signal } from './types'

export const SEED_COMPETITORS: Omit<Competitor, 'created_at'>[] = [
  { id: 'c1',  name: 'Cyberbit + RangeForce', cat: 'range',       threat: 'high',   focus: true  },
  { id: 'c2',  name: 'Immersive Labs',         cat: 'range',       threat: 'high',   focus: true  },
  { id: 'c3',  name: 'SimSpace',               cat: 'range',       threat: 'medium', focus: false },
  { id: 'c4',  name: 'Hack The Box',           cat: 'education',   threat: 'medium', focus: false },
  { id: 'c5',  name: 'TryHackMe',              cat: 'education',   threat: 'low',    focus: false },
  { id: 'c6',  name: 'KnowBe4',               cat: 'awareness',   threat: 'high',   focus: true  },
  { id: 'c7',  name: 'Hoxhunt',               cat: 'awareness',   threat: 'medium', focus: false },
  { id: 'c8',  name: 'CybeReady',             cat: 'awareness',   threat: 'medium', focus: false },
  { id: 'c9',  name: 'Proofpoint SAT',        cat: 'awareness',   threat: 'medium', focus: false },
  { id: 'c10', name: 'SANS Institute',         cat: 'education',   threat: 'medium', focus: false },
  { id: 'c11', name: 'INE Security',           cat: 'education',   threat: 'low',    focus: false },
  { id: 'c12', name: 'Sygnia',                 cat: 'ir-services', threat: 'medium', focus: false },
]

export const SEED_SIGNALS: Omit<Signal, 'created_at'>[] = [
  {
    id: 's1', competitor: 'Cyberbit + RangeForce', category: 'range', type: 'funding', priority: 'high',
    date: '2025-09-23', read: false,
    headline: 'Cyberbit acquires RangeForce — combined cyber range giant',
    summary: 'Two Forrester Wave players merge. New US-based AI-powered SOC readiness platform targeting government and enterprise. Direct consolidation against Cympire.',
    source: 'businesswire.com',
  },
  {
    id: 's2', competitor: 'Immersive Labs', category: 'range', type: 'product', priority: 'high',
    date: '2026-04-29', read: false,
    headline: 'Immersive One — unified drills, labs and reporting',
    summary: 'New unified platform with AI Lab Builder. Heavy emphasis on board-level resilience reporting and full workforce coverage.',
    source: 'immersivelabs.com',
  },
  {
    id: 's3', competitor: 'KnowBe4', category: 'awareness', type: 'partnership', priority: 'medium',
    date: '2025-09-24', read: false,
    headline: 'KnowBe4 + Carahsoft public sector partnership',
    summary: 'Distribution partnership to strengthen US public sector reach. Notable for Cywareness positioning in government deals.',
    source: 'knowbe4.com',
  },
  {
    id: 's4', competitor: 'KnowBe4', category: 'awareness', type: 'product', priority: 'medium',
    date: '2026-02-15', read: false,
    headline: 'HRM+ platform with AIDA defense agents',
    summary: 'Real-time coaching, AI agents detecting risky behaviors. Pivot from SAT toward Human Risk Management category.',
    source: 'gbhackers.com',
  },
  {
    id: 's5', competitor: 'Hoxhunt', category: 'awareness', type: 'product', priority: 'medium',
    date: '2026-01-15', read: false,
    headline: 'Vishing and deepfake simulation expansion',
    summary: 'Multi-channel simulation across email, SMS, voice and deepfake audio. Strong G2 momentum with 4.9 rating.',
    source: 'hoxhunt.com',
  },
  {
    id: 's6', competitor: 'CybeReady', category: 'awareness', type: 'customer', priority: 'low',
    date: '2026-04-07', read: false,
    headline: 'CybeReady featured in 2026 SAT category leaders',
    summary: 'Listed alongside KnowBe4 and SoSafe. Positions automation and adaptive content as differentiators.',
    source: 'gbhackers.com',
  },
  {
    id: 's7', competitor: 'Sygnia', category: 'ir-services', type: 'customer', priority: 'medium',
    date: '2026-04-23', read: false,
    headline: 'Sygnia named in 2026 Gartner Market Guide for IR Retainer Services',
    summary: 'Fourth consecutive year. Gartner now defines IR retainers as proactive AND reactive — overlapping with cyber readiness where Cympire competes.',
    source: 'businesswire.com',
  },
  {
    id: 's8', competitor: 'Sygnia', category: 'ir-services', type: 'product', priority: 'high',
    date: '2026-04-13', read: false,
    headline: '2026 CISO Survey — 73% of CISOs not ready for major attack',
    summary: 'Heavy thought-leadership campaign building demand for readiness services — same buyers Cympire targets. Strong lead-gen engine.',
    source: 'sygnia.co',
  },
  {
    id: 's9', competitor: 'Sygnia', category: 'ir-services', type: 'leadership', priority: 'medium',
    date: '2026-01-15', read: false,
    headline: 'Guy Segal appointed CEO — Corp Dev background signals M&A',
    summary: 'Built MDR practice and Corporate Development division. Background suggests acquisition-driven growth. Watch for M&A in training/range space.',
    source: 'sygnia.co',
  },
]
