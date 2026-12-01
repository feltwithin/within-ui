import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Card } from './card'

export interface SettingSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode | undefined
  description?: ReactNode | undefined
}

export function SettingSection({ title, description, className, children, ...props }: SettingSectionProps) {
  return (
    <section className={cn('flex flex-col gap-2', className)} {...props}>
      {(title || description) && (
        <div className="px-0.5">
          {title && <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>}
          {description && <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{description}</p>}
        </div>
      )}
      <Card className="divide-y divide-border overflow-hidden">{children}</Card>
    </section>
  )
}

export interface SettingRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode
  description?: ReactNode | undefined
  control?: ReactNode | undefined
}

export function SettingRow({ title, description, control, className, children, ...props }: SettingRowProps) {
  return (
    <div
      className={cn('flex items-center justify-between gap-4 px-4 py-3', className)}
      {...props}
    >
      <div className="min-w-0 flex-1">
        <div className="text-[13.5px] font-medium text-ink">{title}</div>
        {description && <div className="mt-0.5 text-xs leading-relaxed text-ink-muted">{description}</div>}
      </div>
      {(control ?? children) && <div className="flex shrink-0 items-center gap-2">{control ?? children}</div>}
    </div>
  )
}
