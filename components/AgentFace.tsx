import type { ReactNode } from 'react'

// The billing agents' faces, as the merchant dashboard draws them
// (zome-merchants app/(dash)/billing/agent-face.tsx): a soft shape with two eyes,
// each with its own way of being alive.

export type AgentID = 'checker' | 'appeals' | 'followup'

export const AGENT: Record<AgentID, { name: string; does: string; color: string }> = {
  checker: { name: 'Claim Checker', does: 'Checks each claim against the HMO’s tariff', color: '#0088ff' },
  appeals: { name: 'Appeal Writer', does: 'Answers queries and short payments', color: '#7c5cff' },
  followup: { name: 'Follow-up', does: 'Chases HMOs that haven’t paid', color: '#ff6a13' },
}

type Props = { agent: AgentID; size?: number; mood?: 'live' | 'think' | 'happy' | 'still' }

// Three soft, abstract bodies of Zome's own: a leaning pebble, a tall
// gumdrop, a wide mochi with two bumps. Not objects, and not anyone else's.
const BODY: Record<AgentID, ReactNode> = {
  checker: <path d="M30 14C44 9 68 10 80 17c11 7 12 27 10 43-2 18-16 29-38 29-22 0-39-7-41-27C9 42 14 20 30 14z" />,
  appeals: <path d="M50 9c21 0 37 16 37 38v31c0 7-5 12-12 12H25c-7 0-12-5-12-12V47C13 25 29 9 50 9z" />,
  followup: <path d="M13 62c0-14 7-24 16-28 0-10 6-17 13-16 4 .6 6.5 3 8 6 1.5-3 4-5.4 8-6 7-1 13 6 13 16 9 4 16 14 16 28 0 17-16 27-37 27S13 79 13 62z" />,
}
// Eyes: tilt, and how low they sit, per agent; Follow-up's are flat.
const EYES: Record<AgentID, { tilt: number; y: number; flat?: boolean }> = {
  checker: { tilt: -3, y: 42 }, appeals: { tilt: 0, y: 40 }, followup: { tilt: -6, y: 52, flat: true },
}

export function AgentFace({ agent, size = 32, mood = 'live' }: Props) {
  const e = EYES[agent]
  return (
    <svg className={`blob ag-${agent} ${mood}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g className="blob-all">
        <g className="blob-body" fill={AGENT[agent].color}>{BODY[agent]}</g>
        <g className="blob-eyes" fill="#fff" transform={`rotate(${e.tilt} 50 50)`}>
          <g className="blob-look">
            {e.flat
              ? <><rect x="36" y={e.y} width="14" height="6" rx="3" /><rect x="54" y={e.y + 4} width="14" height="6" rx="3" /></>
              : <><rect x="38" y={e.y} width="8" height="17" rx="4" /><rect x="54" y={e.y} width="8" height="17" rx="4" /></>}
          </g>
          <g className="blob-happy">
            <path d={`M37 ${e.y + 12}q5-8 10 0M53 ${e.y + 12}q5-8 10 0`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  )
}
