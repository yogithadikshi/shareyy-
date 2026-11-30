import { Link2, PlusSquare, QrCode, Send } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'

const STEPS = [
  {
    stepNumber: '01',
    title: 'Create a sharing room',
    description:
      'Open Shareeyy! on your device, give your device a friendly name, and generate a secure, expiring sharing room.',
    icon: PlusSquare,
  },
  {
    stepNumber: '02',
    title: 'Scan QR code or enter room ID',
    description:
      'Use your phone camera to scan the room QR code or enter the short room code on any browser.',
    icon: QrCode,
  },
  {
    stepNumber: '03',
    title: 'Connect your devices',
    description:
      'Devices handshake automatically over SignalR and establish an encrypted peer-to-peer WebRTC link.',
    icon: Link2,
  },
  {
    stepNumber: '04',
    title: 'Select and transfer files',
    description:
      'Pick photos, videos, documents, or archives, choose the target device, and transfer at full speed.',
    icon: Send,
  },
] as const

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="Four Simple Steps to Transfer Anything"
          description="Designed to feel effortless on same Wi-Fi or across different internet networks."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <Card key={step.stepNumber} hoverable className="p-6 flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#2563EB]">
                    {step.stepNumber}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  {step.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
