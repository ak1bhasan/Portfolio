const STAGES = [
  { step: '01', title: 'Wheat Leaf Images', note: 'Input imagery' },
  { step: '02', title: 'Data Preparation', note: 'Splits & preprocessing' },
  { step: '03', title: 'CNN Classification', note: 'Candidate backbones' },
  { step: '04', title: 'Baseline Evaluation', note: 'Validation metrics' },
  { step: '05', title: 'Model Fusion', note: 'Combined predictions' },
  { step: '06', title: 'Comparative Evaluation', note: 'Accuracy & per-class F1' },
  { step: '07', title: 'Reliability & Efficiency', note: 'Cues vs. compute cost' },
]

export function ResearchPipelineDiagram() {
  return (
    <figure className="pipeline-figure">
      {/* Desktop horizontal 2-row academic workflow SVG */}
      <svg
        className="pipeline-svg pipeline-svg-desktop"
        viewBox="0 0 920 264"
        role="img"
        aria-labelledby="pipeline-desktop-title pipeline-desktop-desc"
      >
        <title id="pipeline-desktop-title">Conceptual research pipeline for wheat plant disease classification</title>
        <desc id="pipeline-desktop-desc">
          Seven-stage conceptual workflow: Wheat Leaf Images, Data Preparation, CNN Classification, Baseline Evaluation, Model Fusion, Comparative Evaluation, and Reliability and Efficiency Analysis.
        </desc>
        <defs>
          <marker
            id="pipe-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--forest)" />
          </marker>
        </defs>

        <rect
          x="1"
          y="1"
          width="918"
          height="262"
          rx="8"
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="1"
        />

        {/* Row 1: Stages 01 -> 02 -> 03 -> 04 */}
        {STAGES.slice(0, 4).map((stage, i) => {
          const x = 28 + i * 222
          const y = 30
          return (
            <g key={stage.step}>
              <rect
                x={x}
                y={y}
                width="196"
                height="82"
                rx="6"
                fill={i === 0 ? 'var(--tint)' : 'var(--paper)'}
                stroke={i === 0 ? 'var(--forest)' : 'var(--line-strong)'}
                strokeWidth="1.15"
              />
              <text x={x + 14} y={y + 23} fill="var(--forest)" fontSize="10.5" fontWeight="650" letterSpacing="1.1">
                STAGE {stage.step}
              </text>
              <text x={x + 14} y={y + 45} fill="var(--ink)" fontSize="13.5" fontWeight="600">
                {stage.title}
              </text>
              <text x={x + 14} y={y + 65} fill="var(--muted)" fontSize="11.5">
                {stage.note}
              </text>
              {i < 3 && (
                <line
                  x1={x + 196}
                  y1={y + 41}
                  x2={x + 219}
                  y2={y + 41}
                  stroke="var(--forest)"
                  strokeWidth="1.4"
                  markerEnd="url(#pipe-arrow)"
                />
              )}
            </g>
          )
        })}

        {/* Connector from Stage 04 down to Row 2 Stage 05 */}
        <path
          d="M 792 112 L 792 132 L 236 132 L 236 150"
          fill="none"
          stroke="var(--forest)"
          strokeWidth="1.4"
          markerEnd="url(#pipe-arrow)"
        />

        {/* Row 2: Stages 05 -> 06 -> 07 (centered) */}
        {STAGES.slice(4).map((stage, i) => {
          const x = 138 + i * 222
          const y = 152
          const isLast = i === 2
          return (
            <g key={stage.step}>
              <rect
                x={x}
                y={y}
                width="196"
                height="82"
                rx="6"
                fill={isLast ? 'var(--research-bg)' : 'var(--paper)'}
                stroke={isLast ? 'var(--research-border)' : 'var(--line-strong)'}
                strokeWidth="1.15"
              />
              <text
                x={x + 14}
                y={y + 23}
                fill={isLast ? '#91E5C5' : 'var(--forest)'}
                fontSize="10.5"
                fontWeight="650"
                letterSpacing="1.1"
              >
                STAGE {stage.step}
              </text>
              <text
                x={x + 14}
                y={y + 45}
                fill={isLast ? '#F1F5F3' : 'var(--ink)'}
                fontSize="13.5"
                fontWeight="600"
              >
                {stage.title}
              </text>
              <text
                x={x + 14}
                y={y + 65}
                fill={isLast ? '#D2E6DD' : 'var(--muted)'}
                fontSize="11.5"
              >
                {stage.note}
              </text>
              {i < 2 && (
                <line
                  x1={x + 196}
                  y1={y + 41}
                  x2={x + 219}
                  y2={y + 41}
                  stroke="var(--forest)"
                  strokeWidth="1.4"
                  markerEnd="url(#pipe-arrow)"
                />
              )}
            </g>
          )
        })}
      </svg>

      {/* Mobile vertical academic workflow SVG */}
      <svg
        className="pipeline-svg pipeline-svg-mobile"
        viewBox="0 0 340 656"
        role="img"
        aria-labelledby="pipeline-mobile-title pipeline-mobile-desc"
      >
        <title id="pipeline-mobile-title">Conceptual research pipeline for wheat plant disease classification</title>
        <desc id="pipeline-mobile-desc">
          Vertical seven-stage conceptual workflow from Wheat Leaf Images through Data Preparation, CNN Classification, Baseline Evaluation, Model Fusion, Comparative Evaluation, to Reliability and Efficiency Analysis.
        </desc>
        <defs>
          <marker
            id="pipe-arrow-m"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--forest)" />
          </marker>
        </defs>

        <rect
          x="1"
          y="1"
          width="338"
          height="654"
          rx="8"
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="1"
        />

        {STAGES.map((stage, i) => {
          const y = 20 + i * 90
          const isFirst = i === 0
          const isLast = i === STAGES.length - 1
          return (
            <g key={stage.step}>
              <rect
                x="22"
                y={y}
                width="296"
                height="66"
                rx="6"
                fill={isLast ? 'var(--research-bg)' : isFirst ? 'var(--tint)' : 'var(--paper)'}
                stroke={isLast ? 'var(--research-border)' : isFirst ? 'var(--forest)' : 'var(--line-strong)'}
                strokeWidth="1.15"
              />
              <text
                x="38"
                y={y + 22}
                fill={isLast ? '#91E5C5' : 'var(--forest)'}
                fontSize="10"
                fontWeight="650"
                letterSpacing="1.1"
              >
                STAGE {stage.step}
              </text>
              <text
                x="38"
                y={y + 41}
                fill={isLast ? '#F1F5F3' : 'var(--ink)'}
                fontSize="14"
                fontWeight="600"
              >
                {stage.title}
              </text>
              <text
                x="38"
                y={y + 56}
                fill={isLast ? '#D2E6DD' : 'var(--muted)'}
                fontSize="11.5"
              >
                {stage.note}
              </text>
              {!isLast && (
                <line
                  x1="170"
                  y1={y + 66}
                  x2="170"
                  y2={y + 87}
                  stroke="var(--forest)"
                  strokeWidth="1.4"
                  markerEnd="url(#pipe-arrow-m)"
                />
              )}
            </g>
          )
        })}
      </svg>

      <figcaption className="pipeline-caption">
        Conceptual methodology overview for the ongoing wheat plant disease classification study.
        Stages represent the workflow under investigation; no experimental results are shown.
      </figcaption>
    </figure>
  )
}
