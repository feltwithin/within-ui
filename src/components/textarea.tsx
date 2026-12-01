'use client'

import { Textarea as SdkTextarea } from '@ui-sdk/react/textarea'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export type TextareaVariant = 'default' | 'mono' | 'code'

export interface TextareaProps extends Omit<ComponentProps<typeof SdkTextarea>, 'className'> {
  variant?: TextareaVariant | undefined
  mono?: boolean | undefined
  className?: string | undefined
}

export function Textarea({
  variant,
  mono = false,
  spellCheck,
  className,
  ...props
}: TextareaProps) {
  const resolvedVariant: TextareaVariant = variant ?? (mono ? 'mono' : 'default')
  const isMono = resolvedVariant === 'mono' || resolvedVariant === 'code'

  return (
    <SdkTextarea
      spellCheck={spellCheck ?? (resolvedVariant === 'code' ? false : undefined)}
      className={cn(
        'w-full rounded-lg border border-border bg-well px-3.5 py-2.5 text-[13px] leading-relaxed text-ink placeholder:text-ink-subtle transition-[background-color,border-color,box-shadow] duration-150 focus:border-border-strong focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-invalid:border-danger-ink data-disabled:cursor-not-allowed data-disabled:opacity-50',
        isMono && 'font-mono text-[12.5px] leading-[1.55] tabular-nums',
        resolvedVariant === 'code' && 'bg-surface-subtle tracking-[-0.01em]',
        className,
      )}
      {...props}
    />
  )
}
