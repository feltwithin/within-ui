import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export interface KbdProps extends HTMLAttributes<HTMLElement> {}

export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-[5px] border border-transparent bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-ink-muted shadow-control',
        className,
      )}
      {...props}
    />
  )
}
