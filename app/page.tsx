import dynamic from 'next/dynamic'
import { GradualBlur } from '@/components/GradualBlur'
import { GradualBlurSection } from '@/components/GradualBlurSection'
import { CleanCard } from '@/components/CleanCard'
import { BackgroundLayers } from '@/components/BackgroundLayers'
import { RotatingText } from '@/components/RotatingText'
import { AnimatedReveal } from '@/components/AnimatedReveal'
import { HowItWorksShowcase } from '@/components/HowItWorksShowcase'
import { Navigation } from '@/components/Navigation'
import { ContentSection } from '@/components/ContentSection'
import { Button } from '@/components/Button'
import { OptimizedHeroImage } from '@/components/OptimizedHeroImage'
import { Magnet } from '@/components/Magnet'

// Dynamic imports for heavy components (Three.js, Swiper) - loaded only on client
const LightPillar = dynamic(() => import('@/components/LightPillar'), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
})

const NeuralNetwork = dynamic(
  () => import('@/components/NeuralNetwork').then((mod) => mod.NeuralNetwork),
  { ssr: false }
)

const ReviewsCarousel = dynamic(
  () => import('@/components/ReviewsCarousel').then((mod) => mod.ReviewsCarousel),
  { ssr: false }
)

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05070b] text-white">
      <BackgroundLayers />
      <div className="relative z-30">
        <AnimatedReveal y={-10} blurPx={12} delay={0.05} duration={0.6}>
          <Navigation />
        </AnimatedReveal>
      </div>

      {/* Hero */}
      <section className="relative z-10 min-h-[calc(100vh-92px)] overflow-hidden">
        {/* Center light pillar (behind content) */}
        <AnimatedReveal
          className="pointer-events-none fixed inset-0 flex items-center justify-center"
          delay={0.2}
          duration={1.1}
          y={0}
          blurPx={18}
        >
          <div aria-hidden className="relative h-screen w-full" style={{ zIndex: 0 }}>
            <LightPillar
              topColor="#ffffff"
              bottomColor="#000000"
              intensity={0.62}
              rotationSpeed={0.22}
              glowAmount={0.0034}
              pillarWidth={2.4}
              pillarHeight={0.4}
              noiseIntensity={0.35}
              pillarRotation={14}
              interactive={false}
              mixBlendMode="normal"
              className="opacity-28"
            />
          </div>
        </AnimatedReveal>

        <div
          className="relative mx-auto grid min-h-[calc(100vh-92px)] max-w-[1200px] grid-cols-1 items-center gap-4 px-6 sm:px-10 md:px-14 lg:px-16 lg:grid-cols-[1.05fr_0.95fr]"
          style={{ zIndex: 1 }}
        >
          {/* Left copy */}
          <div className="pt-10 lg:pt-0">
            <h1 className="font-serif text-[44px] leading-[1.12] md:text-[56px] lg:text-[64px] text-white/90 font-normal tracking-[-0.01em]">
              <span className="mr-3">
                <RotatingText
                  words={['Smarter', 'Faster', 'Stronger', 'Sharper']}
                  className="text-white/95"
                />
              </span>
              Training. Superior Results.
            </h1>

            <GradualBlurSection delay={0.5}>
              <p className="mt-8 max-w-[520px] text-white/55 text-[15px] md:text-[16px] leading-relaxed">
                AI-driven training tailored to your goals.
              </p>
            </GradualBlurSection>

            <GradualBlurSection delay={0.7}>
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3 text-white/65">
                  <span aria-hidden className="text-white/60 text-lg leading-none">
                    ✓
                  </span>
                  <span className="text-[14px] md:text-[15px] tracking-wide">Personalized AI programs</span>
                </div>
                <div className="flex items-center gap-3 text-white/65">
                  <span aria-hidden className="text-white/60 text-lg leading-none">
                    ✓
                  </span>
                  <span className="text-[14px] md:text-[15px] tracking-wide">
                    Real-time performance adjustments
                  </span>
                </div>
              </div>
            </GradualBlurSection>

            <GradualBlurSection delay={0.9}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button aria-label="Start with AI Assistant">
                  Start with AI Assistant
                </Button>
                <Button aria-label="Book Free Session">
                  Book Free Session
                </Button>
              </div>
            </GradualBlurSection>
          </div>

          <GradualBlurSection delay={0.4}>
            <Magnet>
              <OptimizedHeroImage />
            </Magnet>
          </GradualBlurSection>
        </div>
      </section>

      {/* Content Section 1 - How it Works */}
      <ContentSection
        id="how-it-works"
        title="How it Works"
        subtitle="Experience the future of training with our AI-powered platform that adapts to your unique needs and goals."
        className="pt-8 md:pt-12"
      >
        <GradualBlurSection delay={0.5}>
          <HowItWorksShowcase />
        </GradualBlurSection>
      </ContentSection>

      {/* Content Section 2 - System */}
      <ContentSection
        id="system"
        title="The System"
        subtitle="Our advanced system combines machine learning with real-world training methodologies."
        showGlow
        glowPosition="top"
      >

        {/* Neural Network Visualization */}
        <GradualBlurSection delay={0.5}>
          <CleanCard className="mt-8 sm:mt-12 md:mt-16">
            <div className="p-4 sm:p-6 md:p-10 lg:p-12">
              <div className="aspect-[4/3] sm:aspect-video rounded-xl bg-white/5 border border-white/5 overflow-hidden relative">
                <NeuralNetwork neuronCount={18} connectionDensity={0.25} />
                {/* Inner vignette */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, rgba(10,10,10,0.8) 100%)',
                  }}
                />
              </div>
            </div>
          </CleanCard>
        </GradualBlurSection>

        {/* Placeholder for stats */}
        <GradualBlurSection delay={0.7}>
          <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              { value: '98%', label: 'Success Rate' },
              { value: '10K+', label: 'Active Users' },
              { value: '24/7', label: 'AI Support' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-white/90 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-1 sm:mb-2">
                  {stat.value}
                </div>
                <div className="text-white/50 text-[10px] sm:text-xs md:text-sm tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </GradualBlurSection>
      </ContentSection>

      {/* Content Section 3 - Testimonials */}
      <ContentSection
        title="What Our Users Say"
        subtitle="Real stories from people who transformed their training with our platform."
        showGlow
        glowPosition="top-right"
        glowSize={{ width: 500, height: 400 }}
      >
        <GradualBlurSection delay={0.3}>
          <div className="mt-12">
            <ReviewsCarousel />
          </div>
        </GradualBlurSection>
      </ContentSection>

      {/* Content Section 4 - Contact */}
      <ContentSection
        id="contact"
        title="Get Started Today"
        subtitle="Ready to transform your training? Contact us to learn more about our AI-powered solutions."
        showGlow
        glowPosition="top"
        glowSize={{ width: 700, height: 400 }}
        className="pb-32"
      >
        <GradualBlurSection delay={0.5}>
          <CleanCard className="mt-16 mx-auto max-w-[560px]">
            <div className="p-10">
              <div className="space-y-6">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-xl px-4 py-3 text-white/80 text-sm placeholder:text-white/30 focus:outline-none focus:border-white/10 focus:bg-white/[0.03] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your goals..."
                    className="w-full rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-xl px-4 py-3 text-white/80 text-sm placeholder:text-white/30 focus:outline-none focus:border-white/10 focus:bg-white/[0.03] transition-all resize-none"
                  />
                </div>
                <Button
                  type="button"
                  aria-label="Send Message"
                  fullWidth
                >
                  Send Message
                </Button>
              </div>
            </div>
          </CleanCard>
        </GradualBlurSection>
      </ContentSection>
    </main>
  )
}

