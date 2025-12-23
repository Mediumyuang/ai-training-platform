'use client'

import { useState, useMemo, useRef, useEffect } from 'react'

interface Neuron {
  id: number
  x: number
  y: number
  text: string
  description: string
}

interface Connection {
  from: number
  to: number
}

interface NeuralNetworkProps {
  width?: number
  height?: number
  neuronCount?: number
  connectionDensity?: number
}

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function NeuralNetwork({
  width = 800,
  height = 450,
  neuronCount = 15,
  connectionDensity = 0.3,
}: NeuralNetworkProps) {
  const [hoveredNeuron, setHoveredNeuron] = useState<number | null>(null)
  const [hasInteracted, setHasInteracted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  
  // Fixed viewBox dimensions - SVG will scale to fit container
  const viewBoxWidth = width
  const viewBoxHeight = height

  // Check reduced motion preference
  useEffect(() => {
    setReducedMotion(prefersReducedMotion())
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])
  
  // Neuron labels and descriptions (second variant)
  const neuronLabels = [
    { en: 'AI Coach', description: 'Your intelligent training companion that provides personalized guidance and real-time feedback' },
    { en: 'Smart Planning', description: 'Creates optimal workout schedules based on your goals, availability, and performance history' },
    { en: 'Progress Monitor', description: 'Tracks your improvement over time with detailed analytics and visual progress reports' },
    { en: 'Form Checker', description: 'Ensures correct exercise execution through motion analysis and technique evaluation' },
    { en: 'Recovery Manager', description: 'Optimizes rest periods and recovery strategies to maximize training effectiveness' },
    { en: 'Goal Setter', description: 'Helps define realistic targets and creates actionable plans to achieve them' },
    { en: 'Data Collector', description: 'Gathers comprehensive performance information from multiple sources and devices' },
    { en: 'Pattern Finder', description: 'Discovers what training methods work best for you through advanced pattern recognition' },
    { en: 'Adjustment Engine', description: 'Makes real-time workout changes based on your current performance and fatigue levels' },
    { en: 'Health Tracker', description: 'Monitors overall wellness including sleep, stress, and recovery metrics' },
    { en: 'Strength Analyzer', description: 'Evaluates power output, muscle development, and strength progression over time' },
    { en: 'Endurance Optimizer', description: 'Improves stamina training through targeted cardiovascular and metabolic optimization' },
    { en: 'Technique Advisor', description: 'Provides form corrections and technique improvements to prevent injury and maximize results' },
    { en: 'Motivation System', description: 'Keeps you engaged and motivated through personalized encouragement and milestone celebrations' },
    { en: 'Risk Assessor', description: 'Predicts and prevents injury by identifying overtraining and fatigue patterns' },
    { en: 'Customization Hub', description: 'Personalizes your entire training experience to match your unique preferences and needs' },
    { en: 'Feedback Processor', description: 'Learns from your responses and continuously adapts the system to better serve you' },
    { en: 'Success Predictor', description: 'Forecasts training outcomes and helps you understand what to expect from your efforts' },
  ]
  
  // Initialize neurons and connections only once using lazy initialization
  const [neuralData] = useState<{ neurons: Neuron[]; connections: Connection[] }>(() => {
    const nodes: Neuron[] = []
    // Large padding to keep neurons visible on all screen sizes
    const padding = 80
    // Use fixed viewBox dimensions for positioning
    const vbWidth = width
    const vbHeight = height
    // Center the distribution
    const centerX = vbWidth * 0.5
    const centerY = vbHeight * 0.5
    // Use 75% of available space to ensure neurons stay within safe bounds
    const spreadX = (vbWidth - padding * 2) * 0.75
    const spreadY = (vbHeight - padding * 2) * 0.75

    // Generate random neuron positions centered around the middle
    for (let i = 0; i < neuronCount; i++) {
      // Use a simple seeded random function based on neuron id for consistency
      const seed = i * 7919 // Prime number for better distribution
      const randomX = ((seed * 9301 + 49297) % 233280) / 233280
      const randomY = ((seed * 7919 + 49297) % 233280) / 233280
      // Center the distribution: -0.5 to 0.5, then scale and offset
      const offsetX = (randomX - 0.5) * spreadX
      const offsetY = (randomY - 0.5) * spreadY
      
      const label = neuronLabels[i] || { en: `Neuron ${i + 1}`, description: 'Component of the training system' }
      nodes.push({
        id: i,
        x: centerX + offsetX,
        y: centerY + offsetY,
        text: label.en,
        description: label.description,
      })
    }

    // Generate random connections with seeded randomness
    const conns: Connection[] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const seed = (i * nodes.length + j) * 7919
        const random = ((seed * 9301 + 49297) % 233280) / 233280
        if (random < connectionDensity) {
          conns.push({ from: i, to: j })
        }
      }
    }

    return { neurons: nodes, connections: conns }
  })

  const { neurons, connections } = neuralData

  const hoveredConnections = useMemo(() => {
    if (hoveredNeuron === null) return []
    return connections.filter(
      (conn) => conn.from === hoveredNeuron || conn.to === hoveredNeuron
    )
  }, [hoveredNeuron, connections])

  const hoveredNeuronData = hoveredNeuron !== null ? neurons[hoveredNeuron] : null

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[200px] sm:min-h-[260px] md:min-h-[340px] lg:min-h-[400px] flex flex-col">
      <div className="flex-1 relative overflow-hidden">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          className="absolute inset-0"
          preserveAspectRatio="xMidYMid slice"
          onTouchStart={(e) => {
            // Tap on empty area to deselect on mobile
            if ((e.target as SVGElement).tagName === 'svg') {
              setHoveredNeuron(null)
            }
          }}
        >
          {/* SVG filter for glow effect */}
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background connections - barely visible */}
          {connections.map((conn, idx) => {
            const from = neurons[conn.from]
            const to = neurons[conn.to]
            const isHovered = hoveredConnections.some(
              (c) =>
                (c.from === conn.from && c.to === conn.to) ||
                (c.from === conn.to && c.to === conn.from)
            )
            const lineLength = Math.sqrt(
              Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2)
            )
            // Show charge flow only on some lines (every 4th line) and start immediately
            const showCharge = idx % 4 === 0
            const animationDelay = showCharge ? (idx % 4) * 0.1 : 0 // Very small delay for immediate start

            return (
              <g key={`conn-group-${idx}`}>
                {/* Base connection line */}
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isHovered ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.03)'}
                  strokeWidth={isHovered ? 1.5 : 0.5}
                  className="transition-all duration-300"
                />
                {/* Charge flow effect - appears occasionally on fewer lines (disabled for reduced motion) */}
                {showCharge && !reducedMotion && (
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth={isHovered ? 2 : 1.5}
                    strokeLinecap="round"
                    filter="url(#glow)"
                    className="charge-line pointer-events-none"
                    style={{
                      animationDelay: `${animationDelay}s`,
                      strokeDasharray: `15 ${lineLength + 30}`,
                      strokeDashoffset: lineLength + 30,
                    }}
                  />
                )}
              </g>
            )
          })}

          {/* Neurons */}
          {neurons.map((neuron) => {
            const isHovered = hoveredNeuron === neuron.id
            return (
              <g key={neuron.id}>
                {/* Invisible hit area - larger on mobile for easier tapping */}
                <circle
                  cx={neuron.x}
                  cy={neuron.y}
                  r={20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => {
                    setHoveredNeuron(neuron.id)
                    if (!hasInteracted) {
                      setHasInteracted(true)
                    }
                  }}
                  onMouseLeave={() => setHoveredNeuron(null)}
                  onTouchStart={(e) => {
                    e.preventDefault()
                    setHoveredNeuron(neuron.id)
                    if (!hasInteracted) {
                      setHasInteracted(true)
                    }
                  }}
                />
                {/* Glow effect for hovered neuron */}
                {isHovered && (
                  <circle
                    cx={neuron.x}
                    cy={neuron.y}
                    r={12}
                    fill="rgba(255, 255, 255, 0.05)"
                    className="pointer-events-none transition-all duration-300"
                  />
                )}
                {/* Pulsing glow effect (disabled for reduced motion) */}
                {!isHovered && !reducedMotion && (
                  <circle
                    cx={neuron.x}
                    cy={neuron.y}
                    r={10}
                    fill="rgba(255, 255, 255, 0.05)"
                    className="glow-pulse pointer-events-none"
                    style={{
                      animationDelay: `${(neuron.id * 0.2) % 3}s`,
                    }}
                  />
                )}
                {/* Neuron circle - visual only with breathing animation (simplified for reduced motion) */}
                {!isHovered ? (
                  <circle
                    cx={neuron.x}
                    cy={neuron.y}
                    r={6}
                    fill="rgba(255, 255, 255, 0.15)"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth={1}
                    className={`pointer-events-none ${reducedMotion ? '' : 'neuron-pulse'}`}
                    style={reducedMotion ? undefined : {
                      animationDelay: `${(neuron.id * 0.2) % 3}s`,
                    }}
                  >
                    {!reducedMotion && (
                      <animate
                        attributeName="r"
                        values="6;7;6"
                        dur="3s"
                        repeatCount="indefinite"
                        begin={`${(neuron.id * 0.2) % 3}s`}
                      />
                    )}
                  </circle>
                ) : (
                  <circle
                    cx={neuron.x}
                    cy={neuron.y}
                    r={10}
                    fill="rgba(255, 255, 255, 0.4)"
                    stroke="rgba(255, 255, 255, 0.7)"
                    strokeWidth={2}
                    className="pointer-events-none transition-all duration-300"
                  />
                )}
                {/* Text above hovered neuron */}
                {isHovered && (
                  <text
                    x={neuron.x}
                    y={neuron.y - 20}
                    fill="rgba(255, 255, 255, 0.95)"
                    fontSize="16"
                    fontWeight="500"
                    textAnchor="middle"
                    className="pointer-events-none select-none"
                    style={{
                      textShadow: '0 0 8px rgba(255, 255, 255, 0.5), 0 2px 4px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    {neuron.text}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      
      {/* Text caption at the bottom */}
      <div className="min-h-[52px] sm:min-h-[60px] md:min-h-[68px] py-2.5 sm:py-3 flex items-center justify-center border-t border-white/5 mt-auto px-3 sm:px-4">
        <div className="text-white/60 text-[11px] sm:text-xs md:text-sm transition-opacity duration-300 text-center max-w-2xl w-full">
          {hoveredNeuronData ? (
            <div className="opacity-100">
              <div className="font-medium text-white/90 text-xs sm:text-sm md:text-base mb-0.5">{hoveredNeuronData.text}</div>
              <div className="text-white/50 text-[9px] sm:text-[10px] md:text-xs leading-snug line-clamp-2">{hoveredNeuronData.description}</div>
            </div>
          ) : !hasInteracted ? (
            <div className="opacity-80 animate-pulse">
              <span className="font-medium hidden sm:inline">Hover over neurons to explore</span>
              <span className="font-medium sm:hidden">Tap neurons to explore</span>
            </div>
          ) : (
            <span className="opacity-0">Select a neuron</span>
          )}
        </div>
      </div>
    </div>
  )
}

