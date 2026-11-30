import { ArrowRight, PlayCircle, ShieldCheck } from 'lucide-react'
import { NetworkIllustration } from '@/components/landing/NetworkIllustration'
import { Button } from '@/components/ui/Button'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'

export function HeroSection() {
  const goToSection = useSectionNavigation()

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#2563EB]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Share Anything. Anywhere. Instantly.</span>
            </div>

            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0F172A] leading-[1.12]">
              Your Files. Your Devices. One Connection.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Transfer photos, videos, documents and more between your devices. No cables.
              No complicated setup. Just connect and share.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
              <Button as="link" to="/create-room" variant="primary" size="lg">
                <span>Start Sharing</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => goToSection('how-it-works')}
              >
                <PlayCircle className="h-4 w-4 text-[#2563EB]" />
                <span>How It Works</span>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                No file size compression
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                Same Wi-Fi &amp; Cross-Network
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#0F172A]" />
                Works in any modern browser
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <NetworkIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}
