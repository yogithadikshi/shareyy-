import { ArrowRight, Check, Download, Upload } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function QuickSharingSection() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50/70 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Quick Sharing"
          title="Send or Receive in Seconds"
          description="Choose whether you want to host a room and send files, or join an existing room to receive files securely."
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: Send Files */}
          <Card hoverable className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="h-14 w-14 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                  <Upload className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                  Send Files
                </span>
              </div>

              <h3 className="mt-6 text-xl sm:text-2xl font-bold text-[#0F172A]">
                Send Files to Any Device
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                Start a sharing room, pick one or multiple files, and stream them directly
                to connected devices with real-time progress.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Select files from desktop, phone, or tablet</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Drag and drop multiple files at once</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Send files directly to connected devices</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Button as="link" to="/create-room" variant="primary" className="w-full sm:w-auto">
                <span>Send Files Now</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>

          {/* Card 2: Receive Files */}
          <Card hoverable className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="h-14 w-14 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                  <Download className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                  Receive Files
                </span>
              </div>

              <h3 className="mt-6 text-xl sm:text-2xl font-bold text-[#0F172A]">
                Receive Files Securely
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                Scan a QR code or type a short room ID to connect instantly and save
                incoming transfers straight to your device.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Create or join a room with a single code</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Receive files securely over encrypted channels</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Track live speed and completion status</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Button as="link" to="/join-room" variant="secondary" className="w-full sm:w-auto">
                <span>Join a Room</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
