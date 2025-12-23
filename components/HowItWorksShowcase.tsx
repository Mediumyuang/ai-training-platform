'use client'

import { CleanCard } from '@/components/CleanCard'
import { AnimatedReveal } from '@/components/AnimatedReveal'
import { AreaChart } from '@tremor/react'
import { Activity, Dumbbell, Sparkles, Timer } from 'lucide-react'

function HeartRateChart() {
  // 3 phases with multiple points to keep the curve “alive”
  const data = [
    { step: 'W1', bpm: 112 },
    { step: 'W2', bpm: 126 },
    { step: 'W3', bpm: 118 },
    { step: 'S1', bpm: 148 },
    { step: 'S2', bpm: 162 },
    { step: 'S3', bpm: 156 },
    { step: 'C1', bpm: 138 },
    { step: 'C2', bpm: 126 },
    { step: 'C3', bpm: 120 },
  ]

  return (
    <div className="mt-4">
      {/* Local dark scope so Tremor uses dark tokens */}
      <div className="dark relative overflow-hidden rounded-xl bg-white/[0.04] ring-1 ring-white/[0.06] backdrop-blur-sm">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(520px 200px at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 68%)',
          }}
        />

        <AreaChart
          className="h-[120px]"
          data={data}
          index="step"
          categories={['bpm']}
          colors={['slate']}
          showLegend={false}
          showTooltip={false}
          showYAxis={false}
          showXAxis={false}
          showGridLines={false}
          yAxisWidth={0}
          startEndOnly={false}
          valueFormatter={(v: number) => `${v} bpm`}
        />
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.03] px-3 py-2 text-[11px] text-white/65 backdrop-blur-sm">
        <span>Warm-up</span>
        <span>Working sets</span>
        <span>Cooldown</span>
      </div>
    </div>
  )
}

function GlassHeader({
  title,
  meta,
}: {
  title: string
  meta?: string
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="text-[11px] tracking-wide text-white/45">Personalized Plan</div>
        <div className="mt-2 text-[20px] leading-none text-white/90">{title}</div>
        {meta ? <div className="mt-1 text-[12px] text-white/45">{meta}</div> : null}
      </div>
      <div className="flex items-center gap-2 rounded-full bg-white/[0.04] px-3 py-1 text-[11px] text-white/55">
        <Timer className="h-3.5 w-3.5" />
        Today | 45 mins
      </div>
    </div>
  )
}

function WorkoutPlanCard() {
  const items = [
    { label: 'Dumbbell Bench Press', meta: '3 × 6–8', icon: Dumbbell },
    { label: 'Incline DB Press', meta: '3 × 8–10', icon: Dumbbell },
    { label: 'Cable Fly', meta: '3 × 10–12', icon: Sparkles },
    { label: 'Rope Pushdown', meta: '2 × 12–15', icon: Activity },
  ] as const

  return (
    <CleanCard className="p-5 md:p-6" variant="subtle">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(800px 420px at 20% 0%, rgba(255,255,255,0.08) 0%, transparent 55%), radial-gradient(900px 520px at 90% 10%, rgba(255,255,255,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative">
        <GlassHeader title="CHEST DAY" />

        <div className="mt-5 space-y-3">
          {items.map((it) => {
            const Icon = it.icon
            return (
              <div
                key={it.label}
                className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.02] px-3.5 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04]">
                    <Icon className="h-4.5 w-4.5 text-white/70" />
                  </div>
                  <div>
                    <div className="text-[13px] text-white/75">{it.label}</div>
                    <div className="mt-0.5 text-[11px] text-white/35">Tap to see notes</div>
                  </div>
                </div>
                <div className="text-[12px] text-white/50">{it.meta}</div>
              </div>
            )
          })}
        </div>
      </div>
    </CleanCard>
  )
}

function ChatCard() {
  return (
    <CleanCard className="p-5 md:p-6" variant="subtle">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(900px 520px at 70% 0%, rgba(255,255,255,0.08) 0%, transparent 58%), radial-gradient(700px 420px at 0% 80%, rgba(255,255,255,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] tracking-wide text-white/45">AI Coach</div>
            <div className="mt-2 text-[18px] leading-none text-white/90">Session assistant</div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/[0.04] px-3 py-1 text-[11px] text-white/55">
            <Sparkles className="h-3.5 w-3.5" />
            Live
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="max-w-[92%] rounded-2xl bg-white/[0.03] px-4 py-3 text-[12px] leading-relaxed text-white/70">
            Based on today’s data, I’ve adjusted your rest times to optimize performance.
          </div>
          <div className="ml-auto max-w-[92%] rounded-2xl bg-white/[0.06] px-4 py-3 text-[12px] leading-relaxed text-white/80">
            Any updates for my session?
          </div>
          <div className="max-w-[92%] rounded-2xl bg-white/[0.03] px-4 py-3 text-[12px] leading-relaxed text-white/70">
            Keep your first working set at RPE 8. If bar speed drops, reduce load by 2–4%.
          </div>
        </div>
      </div>
    </CleanCard>
  )
}

function HeartRateCard() {
  return (
    <div style={{ filter: 'drop-shadow(0 18px 45px rgba(0,0,0,0.38))' }}>
      <CleanCard
        className="p-5 md:p-6 bg-[#0c0d0f] backdrop-blur-xl ring-1 ring-white/[0.06]"
        variant="subtle"
      >
        {/* Dark overlay to hide text from cards behind */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#0a0b0c]/90"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(900px 520px at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 64%)',
          }}
        />

        <div className="relative">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] tracking-wide text-white/35">Heart rate</div>
              <div className="mt-2 flex items-end gap-2">
                <div className="text-[34px] leading-none text-white/80">162</div>
                <div className="pb-1 text-[12px] text-white/30">bpm</div>
              </div>
              <div className="mt-1 text-[12px] text-white/30">Peak during working sets</div>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
              <Activity className="h-5 w-5 text-white/55" />
            </div>
          </div>

          <HeartRateChart />
        </div>
      </CleanCard>
    </div>
  )
}

export function HowItWorksShowcase() {
  return (
    <div className="mt-16">
      {/* Mobile: stacked (readable) */}
      <div className="grid grid-cols-1 gap-6 md:hidden">
        <AnimatedReveal y={18} blurPx={14} delay={0.05}>
          <WorkoutPlanCard />
        </AnimatedReveal>
        <AnimatedReveal y={18} blurPx={14} delay={0.15}>
          <ChatCard />
        </AnimatedReveal>
        <AnimatedReveal y={18} blurPx={14} delay={0.25}>
          <HeartRateCard />
        </AnimatedReveal>
      </div>

      {/* Desktop: overlapping cards with depth */}
      <div className="relative hidden md:block">
        <div className="relative mx-auto h-[520px] max-w-[1100px]" style={{ perspective: '1400px' }}>
          {/* Workout plan - left/back */}
          <div
            className="absolute left-0 top-14 w-[52%]"
            style={{
              transform:
                'translate3d(0px, 0px, -40px) rotateY(14deg) rotateX(2deg)',
            }}
          >
            <AnimatedReveal y={18} blurPx={14} delay={0.05}>
              <WorkoutPlanCard />
            </AnimatedReveal>
          </div>

          {/* Chat - right/back */}
          <div
            className="absolute right-0 top-6 w-[42%]"
            style={{
              transform:
                'translate3d(0px, 0px, -10px) rotateY(-10deg) rotateX(1deg)',
            }}
          >
            <AnimatedReveal y={18} blurPx={14} delay={0.15}>
              <ChatCard />
            </AnimatedReveal>
          </div>

          {/* Heart rate - front */}
          <div
            className="absolute left-[56%] top-[58%] w-[36%]"
            style={{
              transform:
                'translate3d(-50%, -50%, 60px) rotateY(-2deg) rotateX(1deg)',
            }}
          >
            <AnimatedReveal y={18} blurPx={14} delay={0.25}>
              <HeartRateCard />
            </AnimatedReveal>
          </div>
        </div>
      </div>
    </div>
  )
}


