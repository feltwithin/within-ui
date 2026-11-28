'use client'

import {
  createTabsController,
  Tabs as SdkTabs,
  TabsIndicator as SdkTabsIndicator,
  TabsList as SdkTabsList,
  TabsPanel as SdkTabsPanel,
  TabsTab as SdkTabsTab,
} from '@ui-sdk/react/tabs'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'

export { createTabsController }

export interface TabsProps extends Omit<ComponentProps<typeof SdkTabs>, 'className'> {
  className?: string | undefined
}

export function Tabs({ className, ...props }: TabsProps) {
  return <SdkTabs className={cn('flex flex-col', className)} {...props} />
}

export interface TabsListProps
  extends Omit<ComponentProps<typeof SdkTabsList>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function TabsList({ className, children, ...props }: TabsListProps) {
  return (
    <SdkTabsList
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-well p-0.5',
        className,
      )}
      {...props}
    >
      {children}
      <TabsIndicator />
    </SdkTabsList>
  )
}

export interface TabsIndicatorProps
  extends Omit<ComponentProps<typeof SdkTabsIndicator>, 'className'> {
  className?: string | undefined
}

export function TabsIndicator({ className, ...props }: TabsIndicatorProps) {
  return (
    <SdkTabsIndicator
      className={cn(
        'rounded-[6px] border border-transparent bg-surface-raised shadow-control',
        className,
      )}
      {...props}
    />
  )
}

export interface TabsTabProps extends Omit<ComponentProps<typeof SdkTabsTab>, 'className'> {
  className?: string | undefined
}

export function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <SdkTabsTab
      className={cn(
        'inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-[6px] px-3 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-selected:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export interface TabsPanelProps extends Omit<ComponentProps<typeof SdkTabsPanel>, 'className'> {
  className?: string | undefined
}

export function TabsPanel({ className, ...props }: TabsPanelProps) {
  return <SdkTabsPanel className={cn('outline-none', className)} {...props} />
}
