import { ArrowLeft, Layers } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

interface ModulePlaceholderPageProps {
  title: string
  subtitle: string
  nextModuleLabel: string
}

export function ModulePlaceholderPage({
  title,
  subtitle,
  nextModuleLabel,
}: ModulePlaceholderPageProps) {
  return (
    <section className="py-16 sm:py-24 bg-slate-50/60">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <Card className="p-8 sm:p-10 text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
            <Layers className="h-7 w-7" />
          </div>
          <span className="mt-5 inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
            {nextModuleLabel}
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-[#0F172A]">
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
            {subtitle}
          </p>
          <div className="mt-8 flex justify-center">
            <Button as="link" to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Homepage</span>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
