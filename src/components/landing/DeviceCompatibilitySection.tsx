import {
  ArrowRight,
  Globe,
  Laptop,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'

const PLATFORMS = [
  { name: 'Windows', subtitle: 'Desktop & Surface', icon: Monitor },
  { name: 'Android', subtitle: 'Phones & Foldables', icon: Smartphone },
  { name: 'iOS', subtitle: 'iPhone devices', icon: Smartphone },
  { name: 'macOS', subtitle: 'MacBook & iMac', icon: Laptop },
  { name: 'Tablets', subtitle: 'iPad & Android Tabs', icon: Tablet },
  { name: 'Web browsers', subtitle: 'Chrome, Safari, Edge', icon: Globe },
] as const

export function DeviceCompatibilitySection() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Universal Compatibility"
            title="Works Across Every Device You Own"
            description="No cables, no OS barriers. Share seamlessly between laptops, phones, tablets, and desktop browsers."
          />

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon
              return (
                <Card
                  key={platform.name}
                  hoverable
                  className="p-5 text-center flex flex-col items-center justify-center"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3.5 text-sm sm:text-base font-bold text-[#0F172A]">
                    {platform.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B]">{platform.subtitle}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* About / Ready to Share Section */}
      <section id="about" className="pb-16 sm:pb-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0F172A] px-6 py-10 sm:px-12 sm:py-14 text-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.4)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-200">
                  About Shareeyy!
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                  Direct Device-to-Device Transfers Without Cloud Friction
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Shareeyy! pairs an ASP.NET Core &amp; SignalR coordination layer with
                  encrypted WebRTC DataChannels so your files flow straight from sender
                  to receiver—whether you are side-by-side on Wi-Fi or miles apart.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <Button
                  as="link"
                  to="/create-room"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Create a Room</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  as="link"
                  to="/join-room"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-white text-[#0F172A] hover:bg-slate-100"
                >
                  <span>Join Existing Room</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
