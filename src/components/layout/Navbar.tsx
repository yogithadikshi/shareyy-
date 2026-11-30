import { Menu, X } from 'lucide-react'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Button } from '@/components/ui/Button'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'
import { useUiStore } from '@/store/useUiStore'

const NAV_ITEMS = [
  { label: 'Home', sectionId: undefined },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Features', sectionId: 'features' },
  { label: 'About', sectionId: 'about' },
] as const

export function Navbar() {
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen)
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu)
  const setMobileMenuOpen = useUiStore((state) => state.setMobileMenuOpen)
  const goToSection = useSectionNavigation()

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <BrandLogo />

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goToSection(item.sectionId)}
                className="px-3.5 py-2 text-sm font-medium text-[#1E293B] hover:text-[#2563EB] hover:bg-[#EFF6FF]/70 rounded-lg transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              as="link"
              to="/auth"
              variant="ghost"
              size="sm"
              className="text-[#1E293B]"
            >
              Login
            </Button>
            <Button as="link" to="/create-room" variant="primary" size="sm">
              Get Started
            </Button>
          </div>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goToSection(item.sectionId)}
                className="w-full text-left px-3.5 py-2.5 text-sm font-medium text-[#1E293B] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-xl transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-200/80 grid grid-cols-2 gap-2.5">
            <Button
              as="link"
              to="/auth"
              variant="outline"
              size="sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Button>
            <Button
              as="link"
              to="/create-room"
              variant="primary"
              size="sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
