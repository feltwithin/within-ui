'use client'

import { ariaKeyshortcuts, formatShortcut } from '@ui-sdk/core'
import {
  createMenuController,
  Menu as SdkMenu,
  MenuCheckboxItem as SdkMenuCheckboxItem,
  MenuContent as SdkMenuContent,
  MenuContextTrigger as SdkMenuContextTrigger,
  MenuGroup as SdkMenuGroup,
  MenuGroupLabel as SdkMenuGroupLabel,
  MenuItem as SdkMenuItem,
  MenuItemIcon as SdkMenuItemIcon,
  MenuItemIndicator as SdkMenuItemIndicator,
  MenuRadioGroup as SdkMenuRadioGroup,
  MenuRadioItem as SdkMenuRadioItem,
  MenuSeparator as SdkMenuSeparator,
  MenuShortcut as SdkMenuShortcut,
  MenuSub as SdkMenuSub,
  MenuSubContent as SdkMenuSubContent,
  MenuSubTrigger as SdkMenuSubTrigger,
  MenuTrigger as SdkMenuTrigger,
} from '@ui-sdk/react/menu'
import { createContext, useContext, useId, type ComponentProps, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { HighlightPill } from '../lib/highlight-pill'
import { Icon } from './icon'
import { Kbd } from './kbd'

export {
  createMenuController,
  SdkMenu as DropdownMenu,
  SdkMenu as Menu,
  SdkMenuContextTrigger as MenuContextTrigger,
  SdkMenuGroup as MenuGroup,
  SdkMenuSub as MenuSub,
  SdkMenuTrigger as MenuTrigger,
}

const RadioGroupScopeContext = createContext<string | null>(null)

function encodeScopedValue(scope: string, value: string): string {
  return `${scope}::${value}`
}

function decodeScopedValue(scope: string, value: string): string {
  const prefix = `${scope}::`
  return value.startsWith(prefix) ? value.slice(prefix.length) : value
}

type SdkMenuRadioGroupOnValueChange = NonNullable<
  ComponentProps<typeof SdkMenuRadioGroup>['onValueChange']
>
type SdkMenuRadioGroupChangeDetails = Parameters<SdkMenuRadioGroupOnValueChange>[1]

export type MenuRadioGroupProps<T extends string = string> = Omit<
  ComponentProps<typeof SdkMenuRadioGroup>,
  'value' | 'defaultValue' | 'onValueChange'
> & {
  value?: T | null | undefined
  defaultValue?: T | null | undefined
  onValueChange?: ((value: T, details: SdkMenuRadioGroupChangeDetails) => void) | undefined
}

export function MenuRadioGroup<T extends string = string>({
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}: MenuRadioGroupProps<T>) {
  const scope = useId()
  return (
    <RadioGroupScopeContext.Provider value={scope}>
      <SdkMenuRadioGroup
        {...props}
        {...(value !== undefined
          ? { value: value === null ? null : encodeScopedValue(scope, value) }
          : {})}
        {...(defaultValue !== undefined
          ? { defaultValue: defaultValue === null ? null : encodeScopedValue(scope, defaultValue) }
          : {})}
        {...(onValueChange !== undefined
          ? {
              onValueChange: (next, details) =>
                onValueChange(decodeScopedValue(scope, next) as T, details),
            }
          : {})}
      >
        {children}
      </SdkMenuRadioGroup>
    </RadioGroupScopeContext.Provider>
  )
}

const ITEM_BASE =
  'group relative flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink outline-none transition-colors duration-100 select-none data-highlighted:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40'

const MENU_CONTENT_CLASS =
  'isolate z-50 max-h-(--available-height) min-w-44 overscroll-contain overflow-y-auto rounded-xl border border-transparent bg-overlay p-1 text-ink shadow-overlay outline-none'

function withHighlightPill<S>(children: ReactNode | ((state: S) => ReactNode)) {
  if (typeof children === 'function') {
    return (state: S) => (
      <>
        <HighlightPill className="rounded-lg" />
        {children(state)}
      </>
    )
  }
  return (
    <>
      <HighlightPill className="rounded-lg" />
      {children}
    </>
  )
}

export interface MenuContentProps
  extends Omit<ComponentProps<typeof SdkMenuContent>, 'className'> {
  className?: string | undefined
}

export function MenuContent({
  sideOffset = 6,
  collisionPadding = 12,
  className,
  children,
  ...props
}: MenuContentProps) {
  return (
    <SdkMenuContent
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(MENU_CONTENT_CLASS, className)}
      {...props}
    >
      {withHighlightPill(children)}
    </SdkMenuContent>
  )
}

export interface MenuSubContentProps
  extends Omit<ComponentProps<typeof SdkMenuSubContent>, 'className'> {
  className?: string | undefined
}

export function MenuSubContent({
  sideOffset = 4,
  collisionPadding = 12,
  className,
  children,
  ...props
}: MenuSubContentProps) {
  return (
    <SdkMenuSubContent
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(MENU_CONTENT_CLASS, className)}
      {...props}
    >
      {withHighlightPill(children)}
    </SdkMenuSubContent>
  )
}

export interface MenuItemProps extends Omit<ComponentProps<typeof SdkMenuItem>, 'className'> {
  tone?: 'default' | 'danger' | undefined
  className?: string | undefined
}

export function MenuItem({
  tone = 'default',
  destructive,
  shortcut,
  className,
  children,
  ...props
}: MenuItemProps) {
  const isDanger = destructive ?? tone === 'danger'
  const formattedShortcut = shortcut ? formatShortcut(shortcut) : undefined
  return (
    <SdkMenuItem
      destructive={isDanger}
      aria-keyshortcuts={shortcut ? ariaKeyshortcuts(shortcut) : undefined}
      className={cn(
        ITEM_BASE,
        isDanger && 'text-danger-ink data-highlighted:text-danger-ink',
        className,
      )}
      {...props}
    >
      {typeof children === 'function' ? (
        (state) => (
          <>
            {children(state)}
            {formattedShortcut ? <MenuShortcut>{formattedShortcut}</MenuShortcut> : null}
          </>
        )
      ) : (
        <>
          {children}
          {formattedShortcut ? <MenuShortcut>{formattedShortcut}</MenuShortcut> : null}
        </>
      )}
    </SdkMenuItem>
  )
}

export interface MenuCheckboxItemProps
  extends Omit<ComponentProps<typeof SdkMenuCheckboxItem>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function MenuCheckboxItem({ className, children, ...props }: MenuCheckboxItemProps) {
  return (
    <SdkMenuCheckboxItem className={cn(ITEM_BASE, 'justify-between', className)} {...props}>
      <span className="flex min-w-0 flex-1 items-center gap-2 truncate">{children}</span>
      <SdkMenuItemIndicator className="ml-auto inline-flex shrink-0 items-center text-ink">
        <Icon name="checkmark" size={14} />
      </SdkMenuItemIndicator>
    </SdkMenuCheckboxItem>
  )
}

export interface MenuRadioItemProps
  extends Omit<ComponentProps<typeof SdkMenuRadioItem>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function MenuRadioItem({ value, className, children, ...props }: MenuRadioItemProps) {
  const scope = useContext(RadioGroupScopeContext)
  return (
    <SdkMenuRadioItem
      value={scope === null ? value : encodeScopedValue(scope, value)}
      className={cn(
        ITEM_BASE,
        'justify-between data-checked:font-medium',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2 truncate">{children}</span>
      <SdkMenuItemIndicator className="ml-auto inline-flex shrink-0 items-center text-accent">
        <span className="block h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      </SdkMenuItemIndicator>
    </SdkMenuRadioItem>
  )
}

export interface MenuSubTriggerProps
  extends Omit<ComponentProps<typeof SdkMenuSubTrigger>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function MenuSubTrigger({ className, children, ...props }: MenuSubTriggerProps) {
  return (
    <SdkMenuSubTrigger
      className={cn(ITEM_BASE, 'justify-between data-open:bg-well', className)}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2 truncate">{children}</span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-muted"
        aria-hidden="true"
      >
        <path
          d="M6.5 4.5 10 8l-3.5 3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SdkMenuSubTrigger>
  )
}

export interface MenuGroupLabelProps
  extends Omit<ComponentProps<typeof SdkMenuGroupLabel>, 'className'> {
  className?: string | undefined
}

export function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <SdkMenuGroupLabel
      className={cn('px-2.5 pt-2 pb-1 text-[11px] font-medium text-ink-subtle select-none', className)}
      {...props}
    />
  )
}

export interface MenuSeparatorProps
  extends Omit<ComponentProps<typeof SdkMenuSeparator>, 'className'> {
  className?: string | undefined
}

export function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <SdkMenuSeparator
      className={cn('my-1 h-px bg-border', className)}
      {...props}
    />
  )
}

export interface MenuShortcutProps
  extends Omit<ComponentProps<typeof SdkMenuShortcut>, 'className'> {
  className?: string | undefined
}

export function MenuShortcut({ className, ...props }: MenuShortcutProps) {
  return (
    <SdkMenuShortcut
      render={<Kbd />}
      className={cn('ml-auto', className)}
      {...props}
    />
  )
}

export interface MenuItemIconProps
  extends Omit<ComponentProps<typeof SdkMenuItemIcon>, 'className'> {
  className?: string | undefined
}

export function MenuItemIcon({ className, ...props }: MenuItemIconProps) {
  return (
    <SdkMenuItemIcon
      className={cn(
        'inline-flex h-4 w-4 shrink-0 items-center justify-center text-ink-muted group-data-highlighted:text-ink group-data-destructive:text-danger-ink',
        className,
      )}
      {...props}
    />
  )
}

export interface MenuItemIndicatorProps
  extends Omit<ComponentProps<typeof SdkMenuItemIndicator>, 'className'> {
  className?: string | undefined
}

export function MenuItemIndicator({ className, ...props }: MenuItemIndicatorProps) {
  return (
    <SdkMenuItemIndicator
      className={cn('ml-auto inline-flex shrink-0 items-center text-ink', className)}
      {...props}
    />
  )
}
