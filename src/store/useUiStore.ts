import { create } from 'zustand'

interface UiState {
  isMobileMenuOpen: boolean
  activeSection: string
  setMobileMenuOpen: (open: boolean) => void
  toggleMobileMenu: () => void
  setActiveSection: (section: string) => void
}

export const useUiStore = create<UiState>((set) => ({
  isMobileMenuOpen: false,
  activeSection: 'home',
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setActiveSection: (section) => set({ activeSection: section }),
}))
