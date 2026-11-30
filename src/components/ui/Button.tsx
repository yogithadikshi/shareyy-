import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-sm hover:shadow-md border border-transparent',
  secondary:
    'bg-[#EFF6FF] text-[#2563EB] hover:bg-[#DBEAFE] border border-[#BFDBFE]/60',
  outline:
    'bg-white text-[#0F172A] hover:bg-slate-50 border border-slate-200 shadow-xs',
  ghost: 'bg-transparent text-[#1E293B] hover:bg-slate-100 border border-transparent',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm font-semibold rounded-xl gap-2',
  lg: 'h-12 px-6 text-base font-semibold rounded-xl gap-2.5',
}

const BASE_CLASSES =
  'inline-flex items-center justify-center font-semibold transition-all duration-150 ease-out cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap'

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button'
  }

type LinkButtonProps = CommonProps &
  LinkProps & {
    as: 'link'
  }

type AnchorButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a'
  }

export function Button(props: ButtonProps | LinkButtonProps | AnchorButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children, ...rest } =
    props
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

  if (props.as === 'link') {
    const { as: _as, ...linkRest } = rest as LinkButtonProps
    return (
      <Link className={classes} {...linkRest}>
        {children}
      </Link>
    )
  }

  if (props.as === 'a') {
    const { as: _as, ...anchorRest } = rest as AnchorButtonProps
    return (
      <a className={classes} {...anchorRest}>
        {children}
      </a>
    )
  }

  const { as: _as, type = 'button', ...buttonRest } = rest as ButtonProps
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  )
}
