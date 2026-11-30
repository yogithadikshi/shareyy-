import { DeviceCompatibilitySection } from '@/components/landing/DeviceCompatibilitySection'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { HeroSection } from '@/components/landing/HeroSection'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { QuickSharingSection } from '@/components/landing/QuickSharingSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickSharingSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DeviceCompatibilitySection />
    </>
  )
}
