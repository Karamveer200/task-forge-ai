export const LANDING_COLORS = {
  bgDeep: '#111111',
  bgMid: '#191919',
  bgLight: '#222222',
  textPrimary: '#eeeeee',
  textSecondary: '#b4b4b4',
  textMuted: '#7b7b7b',
  success: '#30A46C',
  danger: '#E54D2E',
  cardBg: 'rgba(255,255,255,0.03)',
  cardBorder: 'rgba(255,255,255,0.08)',
} as const

export type OverlayStage = {
  start: number
  end: number
  label?: string
  headline: string
  subheadline?: string
}

export type ActConfig = {
  id: string
  actNumber: number
  title: string
  scrollHeightVh: number
  videoSrc: string
  fallbackScene: 'economy' | 'tasks' | 'workers' | 'ai' | 'crypto' | 'reputation' | 'marketplace'
  overlayStages: OverlayStage[]
  panelAfter?: 'task' | 'ai-review' | 'wallet' | 'worker' | 'skill-dna' | 'escrow' | 'trust'
}

export const HERO_STATS = [
  { label: 'Paid Today', value: 2.4, prefix: '$', suffix: 'M', decimals: 1 },
  { label: 'Tasks Completed', value: 12481, suffix: '', decimals: 0 },
  { label: 'Average AI Score', value: 98.2, suffix: '', decimals: 1 },
  { label: 'Workers Online', value: 8423, suffix: '', decimals: 0 },
] as const

export const ACTS: ActConfig[] = [
  {
    id: 'act-1',
    actNumber: 1,
    title: 'The Internet Economy',
    scrollHeightVh: 350,
    videoSrc: '/assets/economy-scroll.mp4',
    fallbackScene: 'economy',
    overlayStages: [
      {
        start: 0,
        end: 0.35,
        label: 'ACT I',
        headline: 'The internet economy is massive.',
        subheadline: 'Billions of dollars move through digital work every day — but the infrastructure is fragmented.',
      },
      {
        start: 0.35,
        end: 0.7,
        headline: 'Work is everywhere.',
        subheadline: 'Content, data, design, research, moderation — millions of micro-tasks waiting to be claimed.',
      },
      {
        start: 0.7,
        end: 1,
        headline: 'TaskForge connects it all.',
        subheadline: 'One operating system for posting, completing, verifying, and paying for work online.',
      },
    ],
  },
  {
    id: 'act-2',
    actNumber: 2,
    title: 'Opportunities Become Tasks',
    scrollHeightVh: 280,
    videoSrc: '/assets/task-creation.mp4',
    fallbackScene: 'tasks',
    overlayStages: [
      {
        start: 0,
        end: 0.5,
        label: 'ACT II',
        headline: 'Every opportunity becomes a task.',
        subheadline: 'Businesses post funded work with clear deliverables, deadlines, and escrow protection.',
      },
      {
        start: 0.5,
        end: 1,
        headline: 'Structured. Funded. Ready.',
        subheadline: 'AI-assisted task creation turns vague needs into actionable, verifiable work units.',
      },
    ],
    panelAfter: 'task',
  },
  {
    id: 'act-3',
    actNumber: 3,
    title: 'Humans Complete Work',
    scrollHeightVh: 260,
    videoSrc: '/assets/human-work.mp4',
    fallbackScene: 'workers',
    overlayStages: [
      {
        start: 0,
        end: 0.5,
        label: 'ACT III',
        headline: 'Humans complete the work.',
        subheadline: 'Skilled workers worldwide claim tasks matched to their expertise and availability.',
      },
      {
        start: 0.5,
        end: 1,
        headline: 'Real people. Real output.',
        subheadline: 'From gig workers to specialists — everyone earns on their own terms.',
      },
    ],
    panelAfter: 'worker',
  },
  {
    id: 'act-4',
    actNumber: 4,
    title: 'AI Reviews Everything',
    scrollHeightVh: 260,
    videoSrc: '/assets/ai-review.mp4',
    fallbackScene: 'ai',
    overlayStages: [
      {
        start: 0,
        end: 0.5,
        label: 'ACT IV',
        headline: 'AI reviews everything.',
        subheadline: 'Every submission is scored against deliverable criteria — instantly and objectively.',
      },
      {
        start: 0.5,
        end: 1,
        headline: 'Quality you can trust.',
        subheadline: '98.2 average verification score. Disputes drop. Businesses ship faster.',
      },
    ],
    panelAfter: 'ai-review',
  },
  {
    id: 'act-5',
    actNumber: 5,
    title: 'Crypto Payments Move Instantly',
    scrollHeightVh: 260,
    videoSrc: '/assets/crypto-payments.mp4',
    fallbackScene: 'crypto',
    overlayStages: [
      {
        start: 0,
        end: 0.5,
        label: 'ACT V',
        headline: 'Crypto payments move instantly.',
        subheadline: 'USDC on Base — escrowed on acceptance, released on approval. No waiting.',
      },
      {
        start: 0.5,
        end: 1,
        headline: 'Own your income.',
        subheadline: 'Direct to wallet. No middlemen. No payout delays.',
      },
    ],
    panelAfter: 'wallet',
  },
  {
    id: 'act-6',
    actNumber: 6,
    title: 'Reputation Becomes An Asset',
    scrollHeightVh: 260,
    videoSrc: '/assets/reputation.mp4',
    fallbackScene: 'reputation',
    overlayStages: [
      {
        start: 0,
        end: 0.5,
        label: 'ACT VI',
        headline: 'Reputation becomes an asset.',
        subheadline: 'Your Skill DNA — a living profile of verified capabilities and trust scores.',
      },
      {
        start: 0.5,
        end: 1,
        headline: 'Build once. Earn forever.',
        subheadline: 'Higher reputation unlocks premium tasks and better rates.',
      },
    ],
    panelAfter: 'skill-dna',
  },
  {
    id: 'act-7',
    actNumber: 7,
    title: 'The Marketplace Never Sleeps',
    scrollHeightVh: 300,
    videoSrc: '/assets/marketplace-live.mp4',
    fallbackScene: 'marketplace',
    overlayStages: [
      {
        start: 0,
        end: 0.5,
        label: 'ACT VII',
        headline: 'The marketplace never sleeps.',
        subheadline: '24/7 global activity. Tasks posted, completed, and paid around the clock.',
      },
      {
        start: 0.5,
        end: 1,
        headline: 'Always on. Always earning.',
        subheadline: '8,423 workers online right now. $2.4M paid today.',
      },
    ],
    panelAfter: 'trust',
  },
]
