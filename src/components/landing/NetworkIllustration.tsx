import { CheckCircle2, FileText, Image as ImageIcon, Laptop, Smartphone, Tablet, Wifi } from 'lucide-react'

export function NetworkIllustration() {
  return (
    <div
      className="relative mx-auto w-full max-w-lg rounded-3xl border border-slate-200/90 bg-[#EFF6FF]/60 p-5 sm:p-7 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.1)]"
      aria-label="Illustration of a laptop, smartphone, and tablet connected through a Shareeyy file-sharing network"
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-2.5 border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A] shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
            Room SHY-4829 • Mesh Active
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#2563EB] shrink-0">
          <Wifi className="h-3.5 w-3.5" />
          P2P Direct
        </span>
      </div>

      {/* Connected device network */}
      <div className="relative mt-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Central Laptop Node */}
        <div className="sm:col-span-7 rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/90 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Laptop className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">MacBook Pro</p>
                <p className="text-xs text-[#64748B]">Laptop • Host</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#16A34A]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Ready
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
              <div className="flex items-center gap-2.5 min-w-0">
                <ImageIcon className="h-4 w-4 text-[#2563EB] shrink-0" />
                <span className="text-xs font-medium text-[#1E293B] truncate">
                  Product_Shots.zip
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#64748B] shrink-0">
                128 MB
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 text-[#2563EB] shrink-0" />
                <span className="text-xs font-medium text-[#1E293B] truncate">
                  Q4_Roadmap.pdf
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#16A34A] font-semibold shrink-0">
                Sent
              </span>
            </div>
          </div>
        </div>

        {/* Peer Devices Column (Smartphone + Tablet) */}
        <div className="sm:col-span-5 flex flex-col gap-3.5">
          {/* Smartphone */}
          <div className="rounded-2xl bg-white p-3.5 border border-slate-200/90 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0F172A] truncate">
                  Pixel 9 Android
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  <span className="text-xs text-[#64748B]">Connected</span>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-[11px] text-[#64748B] mb-1">
                <span>Receiving</span>
                <span className="font-mono font-medium text-[#2563EB]">84%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-[84%] rounded-full bg-[#2563EB]" />
              </div>
            </div>
          </div>

          {/* Tablet */}
          <div className="rounded-2xl bg-white p-3.5 border border-slate-200/90 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Tablet className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0F172A] truncate">
                  iPad Air
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  <span className="text-xs text-[#64748B]">Synced • Direct Link</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom network legend */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] px-1">
        <span>Encrypted WebRTC DataChannel</span>
        <span className="font-medium text-[#0F172A]">Same Wi-Fi or Internet</span>
      </div>
    </div>
  )
}
