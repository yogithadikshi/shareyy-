import {
  Activity,
  Files,
  HardDriveUpload,
  History,
  Laptop,
  Lock,
  QrCode,
  Zap,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'

const FEATURES = [
  {
    title: 'Cross-device sharing',
    description:
      'Move files effortlessly between Windows, macOS, Android, iOS, and tablets without installing native apps.',
    icon: Laptop,
  },
  {
    title: 'QR code connection',
    description:
      'Pair devices in seconds by scanning a scannable room QR code or entering a short room ID.',
    icon: QrCode,
  },
  {
    title: 'High-speed peer-to-peer transfer',
    description:
      'WebRTC DataChannels stream directly between devices over your local Wi-Fi or across the internet.',
    icon: Zap,
  },
  {
    title: 'Multiple file sharing',
    description:
      'Queue photos, documents, and archives together and send batches in one smooth session.',
    icon: Files,
  },
  {
    title: 'Large file support',
    description:
      'Smart chunking and DataChannel backpressure handling keep large video and ZIP transfers stable.',
    icon: HardDriveUpload,
  },
  {
    title: 'Real-time transfer progress',
    description:
      'Monitor live percentage, transfer speed, and remaining time driven by actual WebRTC transfer events.',
    icon: Activity,
  },
  {
    title: 'Secure connections',
    description:
      'Encrypted DTLS transport, authenticated SignalR signaling, expiring room codes, and strict file checks.',
    icon: Lock,
  },
  {
    title: 'Transfer history',
    description:
      'Review sent and received transfer records with search, date filters, and completion status.',
    icon: History,
  },
] as const

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-16 sm:py-24 bg-slate-50/70 border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Features"
          title="Built for Speed, Simplicity, and Trust"
          description="Every feature is engineered around real peer-to-peer performance and clean usability."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} hoverable className="p-6">
                <div className="h-11 w-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-[#0F172A]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
