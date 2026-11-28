'use client'

import { Separator as SdkSeparator } from '@ui-sdk/react/separator'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export interface SeparatorProps
  extends Omit<ComponentProps<typeof SdkSeparator>, 'className'> {
  className?: string | undefined
}

export function Separator({ className, ...props }: SeparatorProps) {
  return (
    <SdkSeparator
      className={cn(
        'shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-px',
        className,
      )}
      {...props}
    />
  )
}
