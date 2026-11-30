import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hoverable?: boolean
}

export function Card({ children, className = '', hoverable = false }: CardProps) {
  return (
    <div
      className={`bg-white border border-slate-200/80 rounded-2xl shadow-[0_10px_30px_-12px_rgba(15,23,42,0.08)] ${
        hoverable
          ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-[0_18px_40px_-14px_rgba(37,99,235,0.14)]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
