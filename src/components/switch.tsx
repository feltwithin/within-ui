'use client'

import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb,
} from '@ui-sdk/react/switch'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export interface SwitchProps
  extends Omit<ComponentProps<typeof SdkSwitch>, 'className' | 'children'> {
  className?: string | undefined
}

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SdkSwitch
      className={cn(
        'group inline-flex h-6 w-10.5 shrink-0 cursor-pointer items-center rounded-[7.5px] border border-transparent bg-well p-0.5 shadow-well transition-[background-color,border-color,box-shadow] duration-300 ease-(--within-ease) select-none data-checked:bg-primary data-checked:shadow-well-checked data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <SwitchThumb />
    </SdkSwitch>
  )
}

export interface SwitchThumbProps
  extends Omit<ComponentProps<typeof SdkSwitchThumb>, 'className'> {
  className?: string | undefined
}

export function SwitchThumb({ className, ...props }: SwitchThumbProps) {
  return (
    <SdkSwitchThumb
      className={cn(
        'pointer-events-none block h-4.5 w-4.5 rounded-[4.5px] bg-surface shadow-thumb group-data-checked:translate-x-4.5 group-data-checked:bg-primary-fg group-data-checked:shadow-thumb-checked group-enabled:group-active:w-[21px] group-enabled:group-data-checked:group-active:translate-x-[15px] motion-reduce:group-active:w-4.5 motion-reduce:group-data-checked:group-active:translate-x-4.5',
        className,
      )}
      {...props}
    />
  )
}
