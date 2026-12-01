'use client'

import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue,
} from '@ui-sdk/react/progress'
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

export type ProgressTone = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
export type ProgressSize = 'xs' | 'sm' | 'md'

const TRACK_SIZE: Record<ProgressSize, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2.5',
}

const INDICATOR_TONE: Record<ProgressTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success-ink',
  warning: 'bg-warning-ink',
  danger: 'bg-danger-solid',
  info: 'bg-info-ink',
}

const RING_STROKE_TONE: Record<ProgressTone, string> = {
  primary: 'stroke-primary',
  accent: 'stroke-accent',
  success: 'stroke-success-ink',
  warning: 'stroke-warning-ink',
  danger: 'stroke-danger-solid',
  info: 'stroke-info-ink',
}

export interface ProgressProps extends Omit<ComponentProps<typeof SdkProgress>, 'className'> {
  className?: string | undefined
}

export function Progress({ className, ...props }: ProgressProps) {
  return <SdkProgress className={cn('flex w-full flex-col gap-1.5', className)} {...props} />
}

export interface ProgressLabelProps
  extends Omit<ComponentProps<typeof SdkProgressLabel>, 'className'> {
  className?: string | undefined
}

export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <SdkProgressLabel
      className={cn('text-xs font-medium tracking-[-0.01em] text-ink', className)}
      {...props}
    />
  )
}

export interface ProgressValueProps
  extends Omit<ComponentProps<typeof SdkProgressValue>, 'className'> {
  className?: string | undefined
}

export function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <SdkProgressValue
      className={cn('within-data text-xs text-ink-muted', className)}
      {...props}
    />
  )
}

export interface ProgressTrackProps
  extends Omit<ComponentProps<typeof SdkProgressTrack>, 'className'> {
  size?: ProgressSize | undefined
  className?: string | undefined
}

export function ProgressTrack({ size = 'sm', className, ...props }: ProgressTrackProps) {
  return (
    <SdkProgressTrack
      className={cn(
        'relative w-full overflow-hidden rounded-full bg-well',
        TRACK_SIZE[size],
        className,
      )}
      {...props}
    />
  )
}

export interface ProgressIndicatorProps
  extends Omit<ComponentProps<typeof SdkProgressIndicator>, 'className'> {
  tone?: ProgressTone | undefined
  className?: string | undefined
}

export function ProgressIndicator({
  tone = 'primary',
  className,
  ...props
}: ProgressIndicatorProps) {
  return (
    <SdkProgressIndicator
      className={cn(
        'h-full rounded-full transition-[width] duration-300 ease-(--within-ease) motion-reduce:transition-none',
        INDICATOR_TONE[tone],
        className,
      )}
      {...props}
    />
  )
}

export interface ProgressBarProps extends Omit<ProgressProps, 'children'> {
  label?: ReactNode | undefined
  showValue?: boolean | undefined
  size?: ProgressSize | undefined
  tone?: ProgressTone | undefined
}

export function ProgressBar({
  label,
  showValue = false,
  size = 'sm',
  tone = 'primary',
  ...props
}: ProgressBarProps) {
  return (
    <Progress {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2">
          {label ? <ProgressLabel>{label}</ProgressLabel> : <span />}
          {showValue && <ProgressValue />}
        </div>
      )}
      <ProgressTrack size={size}>
        <ProgressIndicator tone={tone} />
      </ProgressTrack>
    </Progress>
  )
}

export interface ProgressSegment {
  value: number
  tone?: ProgressTone | undefined
  color?: string | undefined
  label?: string | undefined
}

export interface StackedProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  segments: ProgressSegment[]
  total?: number | undefined
  size?: ProgressSize | undefined
}

export function StackedProgressBar({
  segments,
  total,
  size = 'sm',
  className,
  ...props
}: StackedProgressBarProps) {
  const sum = total ?? segments.reduce((acc, s) => acc + Math.max(0, s.value), 0)
  const denom = sum > 0 ? sum : 1

  return (
    <div
      role="img"
      className={cn(
        'flex w-full gap-0.5 overflow-hidden rounded-full bg-well',
        TRACK_SIZE[size],
        className,
      )}
      {...props}
    >
      {segments.map((seg, i) => {
        const pct = Math.max(0, Math.min(100, (Math.max(0, seg.value) / denom) * 100))
        if (pct <= 0) return null
        return (
          <span
            key={seg.label ?? i}
            title={seg.label ? `${seg.label}: ${seg.value}` : undefined}
            className={cn(
              'h-full first:rounded-l-full last:rounded-r-full transition-[width] duration-300 ease-(--within-ease) motion-reduce:transition-none',
              !seg.color && INDICATOR_TONE[seg.tone ?? 'primary'],
            )}
            style={{
              width: `${pct}%`,
              backgroundColor: seg.color,
            }}
          />
        )
      })}
    </div>
  )
}

export interface ProgressRingProps extends HTMLAttributes<HTMLDivElement> {
  value?: number | null | undefined
  max?: number | undefined
  size?: number | undefined
  strokeWidth?: number | undefined
  tone?: ProgressTone | undefined
  color?: string | undefined
  empty?: boolean | undefined
  children?: ReactNode | undefined
}

export function ProgressRing({
  value = 0,
  max = 100,
  size = 28,
  strokeWidth = 3,
  tone = 'primary',
  color,
  empty = false,
  children,
  className,
  ...props
}: ProgressRingProps) {
  const safeMax = max > 0 ? max : 100
  const clamped = value == null ? 0 : Math.max(0, Math.min(safeMax, value))
  const ratio = clamped / safeMax
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - ratio)

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={value == null ? undefined : clamped}
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={empty ? '2.5 2.5' : undefined}
          className="stroke-well-focus"
        />
        {!empty && ratio > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={color ? { stroke: color } : undefined}
            className={cn(
              'transition-[stroke-dashoffset] duration-300 ease-(--within-ease) motion-reduce:transition-none',
              !color && RING_STROKE_TONE[tone],
            )}
          />
        )}
      </svg>
      {children && (
        <span className="absolute inset-0 flex items-center justify-center">{children}</span>
      )}
    </div>
  )
}
