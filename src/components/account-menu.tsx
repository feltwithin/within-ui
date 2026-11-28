'use client'

import { PopoverContent as SdkPopoverContent } from '@ui-sdk/react/popover'
import { useCallback, useRef, useState, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Popover, PopoverTitle, PopoverTrigger } from './popover'
import { PopupBubble } from './popup-bubble'
import { Separator } from './separator'

export type AccountWorkspace = 'personal' | 'studio' | 'team'
export type AccountMenuAction = 'profile' | 'preferences' | 'billing' | 'help' | 'signout'

export interface AccountMenuProps {
  initial?: string | undefined
  userLabel?: string | undefined
  workspace?: AccountWorkspace | undefined
  defaultWorkspace?: AccountWorkspace | undefined
  onWorkspaceChange?: ((workspace: AccountWorkspace) => void) | undefined
  onAction?: ((action: AccountMenuAction) => void) | undefined
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  side?: 'top' | 'right' | 'bottom' | 'left' | undefined
  align?: 'start' | 'center' | 'end' | undefined
  disabled?: boolean | undefined
  className?: string | undefined
}

function CheckIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-checked={visible ? '' : undefined}
      className={cn(
        'within-account-check ml-auto shrink-0 text-ink',
        visible ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-50',
      )}
    >
      <path d="M3.25 8.5 6.4 11.65 12.75 4.75" />
    </svg>
  )
}

interface HighlightRect {
  top: number
  height: number
  visible: boolean
  instant: boolean
}

function HoverGroup({
  children,
  className,
}: {
  children: (handlers: {
    onItemEnter: (el: HTMLElement) => void
    onItemFocus: (el: HTMLElement) => void
  }) => ReactNode
  className?: string | undefined
}) {
  const groupRef = useRef<HTMLDivElement | null>(null)
  const [rect, setRect] = useState<HighlightRect>({
    top: 0,
    height: 0,
    visible: false,
    instant: true,
  })

  const moveTo = useCallback((el: HTMLElement) => {
    const group = groupRef.current
    if (!group) return
    const groupBox = group.getBoundingClientRect()
    const itemBox = el.getBoundingClientRect()
    const top = itemBox.top - groupBox.top
    const height = itemBox.height
    setRect((prev) => ({
      top,
      height,
      visible: true,
      instant: !prev.visible,
    }))
  }, [])

  const hide = useCallback(() => {
    setRect((prev) => (prev.visible ? { ...prev, visible: false } : prev))
  }, [])

  return (
    <div
      ref={groupRef}
      onPointerLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          hide()
        }
      }}
      className={cn('relative', className)}
    >
      <div
        aria-hidden="true"
        data-visible={rect.visible ? '' : undefined}
        data-instant={rect.instant ? '' : undefined}
        className="within-account-hover-pill pointer-events-none absolute inset-x-1 top-0 z-[1] rounded-xl bg-ink/[0.06]"
        style={{
          transform: `translateY(${rect.top}px)`,
          height: `${rect.height}px`,
          opacity: rect.visible ? 1 : 0,
        }}
      />
      {children({ onItemEnter: moveTo, onItemFocus: moveTo })}
    </div>
  )
}

const WORKSPACE_ITEMS: {
  id: AccountWorkspace
  label: string
}[] = [
  { id: 'personal', label: 'Personal' },
  { id: 'studio', label: 'Studio' },
  { id: 'team', label: 'Team' },
]

export function AccountMenu({
  initial = 'J',
  userLabel = 'Account menu',
  workspace: controlledWorkspace,
  defaultWorkspace = 'personal',
  onWorkspaceChange,
  onAction,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  side = 'bottom',
  align = 'end',
  disabled = false,
  className,
}: AccountMenuProps) {
  const [uncontrolledWorkspace, setUncontrolledWorkspace] =
    useState<AccountWorkspace>(defaultWorkspace)
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false)

  const workspace = controlledWorkspace ?? uncontrolledWorkspace
  const isOpen = controlledOpen ?? uncontrolledOpen

  function handleOpenChange(next: boolean) {
    if (controlledOpen === undefined) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  function selectWorkspace(next: AccountWorkspace) {
    if (controlledWorkspace === undefined) setUncontrolledWorkspace(next)
    onWorkspaceChange?.(next)
  }

  function triggerAction(action: AccountMenuAction) {
    onAction?.(action)
    handleOpenChange(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        disabled={disabled}
        aria-label={userLabel}
        className={cn(
          'group relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-surface p-[2.5px] shadow-control transition-[box-shadow,scale] duration-200 ease-(--within-ease) will-change-[scale] select-none hover:shadow-control-hover enabled:active:scale-(--within-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-open:shadow-[0_0_0_1.5px_var(--within-danger-solid),0_1px_2px_0_oklch(0_0_0/0.10)] data-disabled:cursor-not-allowed data-disabled:opacity-50',
          className,
        )}
      >
        <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-well text-xs font-semibold leading-none text-ink transition-colors duration-150 group-hover:bg-well-focus">
          {initial}
        </span>
      </PopoverTrigger>

      <SdkPopoverContent
        data-account-menu=""
        side={side}
        align={align}
        sideOffset={10}
        alignOffset={align === 'center' ? 0 : -12}
        collisionPadding={12}
        arrowPadding={16}
        className="isolate z-50 w-52 overflow-visible rounded-2xl border border-transparent bg-transparent p-0 text-ink"
      >
        <PopupBubble tone="overlay" />
        <PopoverTitle className="sr-only">{userLabel}</PopoverTitle>
        <div className="max-h-(--available-height) overscroll-contain overflow-x-hidden overflow-y-auto rounded-[inherit]">
          <HoverGroup>
            {({ onItemEnter, onItemFocus }) => (
              <>
                <div className="flex flex-col p-1">
                  {WORKSPACE_ITEMS.map((item) => {
                    const active = workspace === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onPointerEnter={(e) => onItemEnter(e.currentTarget)}
                        onFocus={(e) => onItemFocus(e.currentTarget)}
                        onClick={() => selectWorkspace(item.id)}
                        className="relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100"
                      >
                        <span>{item.label}</span>
                        <CheckIcon visible={active} />
                      </button>
                    )
                  })}
                </div>

                <Separator className="relative z-0" />

                <div className="flex flex-col p-1">
                  <button
                    type="button"
                    onPointerEnter={(e) => onItemEnter(e.currentTarget)}
                    onFocus={(e) => onItemFocus(e.currentTarget)}
                    onClick={() => triggerAction('profile')}
                    className="relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onPointerEnter={(e) => onItemEnter(e.currentTarget)}
                    onFocus={(e) => onItemFocus(e.currentTarget)}
                    onClick={() => triggerAction('preferences')}
                    className="relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100"
                  >
                    Preferences
                  </button>
                </div>

                <Separator className="relative z-0" />

                <div className="flex flex-col p-1">
                  <button
                    type="button"
                    onPointerEnter={(e) => onItemEnter(e.currentTarget)}
                    onFocus={(e) => onItemFocus(e.currentTarget)}
                    onClick={() => triggerAction('billing')}
                    className="relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100"
                  >
                    Billing
                  </button>
                  <button
                    type="button"
                    onPointerEnter={(e) => onItemEnter(e.currentTarget)}
                    onFocus={(e) => onItemFocus(e.currentTarget)}
                    onClick={() => triggerAction('help')}
                    className="relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100"
                  >
                    Help
                  </button>
                  <button
                    type="button"
                    onPointerEnter={(e) => onItemEnter(e.currentTarget)}
                    onFocus={(e) => onItemFocus(e.currentTarget)}
                    onClick={() => triggerAction('signout')}
                    className="relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100"
                  >
                    Sign out
                  </button>
                </div>
              </>
            )}
          </HoverGroup>
        </div>
      </SdkPopoverContent>
    </Popover>
  )
}
