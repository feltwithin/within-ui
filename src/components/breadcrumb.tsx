import type { AnchorHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {}

export function Breadcrumb({ 'aria-label': ariaLabel = 'Breadcrumb', className, ...props }: BreadcrumbProps) {
  return <nav aria-label={ariaLabel} className={cn('min-w-0', className)} {...props} />
}

export interface BreadcrumbListProps extends HTMLAttributes<HTMLOListElement> {}

export function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      className={cn(
        'flex flex-wrap items-center gap-1.5 text-[13px] tracking-[-0.01em] text-ink-muted',
        className,
      )}
      {...props}
    />
  )
}

export interface BreadcrumbItemProps extends LiHTMLAttributes<HTMLLIElement> {}

export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <li className={cn('inline-flex min-w-0 items-center gap-1.5', className)} {...props} />
}

export interface BreadcrumbLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  asButton?: boolean | undefined
  onPress?: (() => void) | undefined
}

export function BreadcrumbLink({
  asButton = false,
  onPress,
  onClick,
  href,
  className,
  children,
  ...props
}: BreadcrumbLinkProps) {
  const shared = cn(
    'inline-flex cursor-pointer items-center truncate rounded-md px-1 py-0.5 text-ink-muted transition-colors duration-150 hover:bg-well/70 hover:text-ink',
    className,
  )

  if (asButton || (!href && onPress)) {
    return (
      <button
        type="button"
        onClick={(e) => {
          onPress?.()
          onClick?.(e as unknown as React.MouseEvent<HTMLAnchorElement>)
        }}
        className={shared}
      >
        {children}
      </button>
    )
  }

  return (
    <a href={href} onClick={onClick} className={shared} {...props}>
      {children}
    </a>
  )
}

export interface BreadcrumbPageProps extends HTMLAttributes<HTMLSpanElement> {}

export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('truncate px-1 py-0.5 font-medium text-ink', className)}
      {...props}
    />
  )
}

export interface BreadcrumbSeparatorProps extends LiHTMLAttributes<HTMLLIElement> {
  children?: ReactNode | undefined
}

export function BreadcrumbSeparator({
  children,
  className,
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <li
      role="presentation"
      aria-hidden="true"
      className={cn('inline-flex shrink-0 items-center text-ink-subtle select-none', className)}
      {...props}
    >
      {children ?? (
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
          <path
            d="M6.25 4.25 9.75 8l-3.5 3.75"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </li>
  )
}

export interface BreadcrumbEllipsisProps extends HTMLAttributes<HTMLSpanElement> {}

export function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={cn('inline-flex h-6 w-6 items-center justify-center text-ink-subtle', className)}
      {...props}
    >
      …
    </span>
  )
}
