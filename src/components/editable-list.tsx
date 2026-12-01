'use client'

import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Button } from './button'
import { Icon } from './icon'
import { IconButton } from './icon-button'

export interface EditableListProps<T> {
  items: readonly T[]
  renderItem: (item: T, index: number) => ReactNode
  onAdd?: (() => void) | undefined
  onMove?: ((from: number, to: number) => void) | undefined
  onRemove?: ((index: number) => void) | undefined
  minItems?: number | undefined
  maxItems?: number | undefined
  addLabel?: ReactNode | undefined
  itemKey?: ((item: T, index: number) => string | number) | undefined
  className?: string | undefined
  rowClassName?: string | undefined
}

export function EditableList<T>({
  items,
  renderItem,
  onAdd,
  onMove,
  onRemove,
  minItems = 0,
  maxItems,
  addLabel = 'Add item',
  itemKey,
  className,
  rowClassName,
}: EditableListProps<T>) {
  const canRemove = Boolean(onRemove) && items.length > minItems
  const canAdd = Boolean(onAdd) && (maxItems === undefined || items.length < maxItems)

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {items.map((item, idx) => (
        <div key={itemKey ? itemKey(item, idx) : idx} className={cn('flex items-center gap-2', rowClassName)}>
          <div className="min-w-0 flex-1">{renderItem(item, idx)}</div>
          {onMove && (
            <div className="flex shrink-0 items-center gap-0.5">
              <IconButton
                type="button"
                size="sm"
                aria-label="Move up"
                disabled={idx === 0}
                onClick={() => onMove(idx, idx - 1)}
              >
                <Icon name="chevron-down" size={14} className="rotate-180" />
              </IconButton>
              <IconButton
                type="button"
                size="sm"
                aria-label="Move down"
                disabled={idx === items.length - 1}
                onClick={() => onMove(idx, idx + 1)}
              >
                <Icon name="chevron-down" size={14} />
              </IconButton>
            </div>
          )}
          {canRemove && (
            <IconButton
              type="button"
              size="sm"
              aria-label="Remove item"
              onClick={() => onRemove?.(idx)}
            >
              <Icon name="close" size={14} />
            </IconButton>
          )}
        </div>
      ))}
      {canAdd && onAdd && (
        <Button type="button" variant="ghost" size="sm" className="self-start" onClick={onAdd}>
          <Icon name="add" size={14} />
          {addLabel}
        </Button>
      )}
    </div>
  )
}
