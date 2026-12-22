import { useId, useState } from 'react'
import { Info } from 'lucide-react'
import './MetricHelp.css'

export const INDEX_EXPLANATIONS = {
  volume: 'Shows whether more or less produce is being brought to the market over time. It does not show how much was sold.',
  price: 'Shows whether produce at the market is generally getting more expensive or cheaper over time.',
} as const

type MetricHelpProps = {
  metric: keyof typeof INDEX_EXPLANATIONS
  label: string
}

// Hover over the name on a computer, or tap the name on a phone.
export default function MetricHelp({ metric, label }: MetricHelpProps) {
  const [open, setOpen] = useState(false)
  const tooltipId = useId()

  return (
    <span
      className="metric-help"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="metric-help-trigger"
        aria-label={`${label}. ${INDEX_EXPLANATIONS[metric]}`}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        <span>{label}</span>
        <Info size={13} aria-hidden="true" className="metric-help-icon" />
      </button>
      {open && (
        <span id={tooltipId} role="tooltip" className="metric-help-popup">
          {INDEX_EXPLANATIONS[metric]}
        </span>
      )}
    </span>
  )
}
