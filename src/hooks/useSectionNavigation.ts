import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUiStore } from '@/store/useUiStore'

export function useSectionNavigation() {
  const navigate = useNavigate()
  const location = useLocation()
  const setMobileMenuOpen = useUiStore((state) => state.setMobileMenuOpen)

  return useCallback(
    (sectionId?: string) => {
      setMobileMenuOpen(false)

      if (!sectionId) {
        if (location.pathname !== '/') {
          navigate('/')
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      if (location.pathname !== '/') {
        navigate(`/#${sectionId}`)
        return
      }

      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [location.pathname, navigate, setMobileMenuOpen],
  )
}
