import { Link } from 'react-router-dom'

interface BrandLogoProps {
  size?: 'sm' | 'md'
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const iconBoxClass = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl'
  const textClass = size === 'sm' ? 'text-lg' : 'text-xl'

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-xl"
      aria-label="Shareeyy! Home"
    >
      <span
        className={`${iconBoxClass} bg-[#2563EB] text-white inline-flex items-center justify-center shadow-sm shrink-0`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="7" cy="12" r="2.4" fill="currentColor" />
          <circle cx="17" cy="6.5" r="2.4" fill="currentColor" />
          <circle cx="17" cy="17.5" r="2.4" fill="currentColor" />
          <path
            d="M9.1 10.8 14.9 7.7M9.1 13.2 14.9 16.3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`${textClass} font-bold tracking-tight text-[#0F172A] leading-none`}
      >
        Shareeyy<span className="text-[#2563EB]">!</span>
      </span>
    </Link>
  )
}
