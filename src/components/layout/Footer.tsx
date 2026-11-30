import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { BRAND } from '@/config/constants'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const goToSection = useSectionNavigation()

  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-sm">
            <BrandLogo />
            <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
              {BRAND.tagline} Direct, encrypted device-to-device file sharing built for
              every screen and network.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#1E293B]"
          >
            <button
              type="button"
              onClick={() => goToSection('about')}
              className="hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => goToSection('features')}
              className="hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              Features
            </button>
            <Link to="/privacy" className="hover:text-[#2563EB] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#2563EB] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/contact" className="hover:text-[#2563EB] transition-colors">
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#64748B]">
          <p>&copy; {CURRENT_YEAR} {BRAND.name} All rights reserved.</p>
          <p>Peer-to-peer WebRTC transfer • Zero intermediate file storage</p>
        </div>
      </div>
    </footer>
  )
}
