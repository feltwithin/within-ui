import type { ReactNode } from 'react';
export interface EditableListProps<T> {
    items: readonly T[];
    renderItem: (item: T, index: number) => ReactNode;
    onAdd?: (() => void) | undefined;
    onMove?: ((from: number, to: number) => void) | undefined;
    onRemove?: ((index: number) => void) | undefined;
    minItems?: number | undefined;
    maxItems?: number | undefined;
    addLabel?: ReactNode | undefined;
    itemKey?: ((item: T, index: number) => string | number) | undefined;
    className?: string | undefined;
    rowClassName?: string | undefined;
}
export declare function EditableList<T>({ items, renderItem, onAdd, onMove, onRemove, minItems, maxItems, addLabel, itemKey, className, rowClassName, }: EditableListProps<T>): import("react").JSX.Element;
