import { type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
export interface SortableTreeItemData {
    id: string;
    label: string;
    depth?: number | undefined;
    disabled?: boolean | undefined;
}
export type TreeDropPosition = 'before' | 'inside' | 'after';
export interface TreeMoveEvent {
    sourceId: string;
    targetId: string;
    position: TreeDropPosition;
    nextItems: SortableTreeItemData[];
}
export interface SortableTreeRenderMeta {
    isDragging: boolean;
    isGrabbed: boolean;
    dropPosition: TreeDropPosition | null;
    depth: number;
    handleProps: {
        role: 'button';
        tabIndex: number;
        'aria-label': string;
        'aria-pressed': boolean;
        onPointerDown: (e: ReactPointerEvent<HTMLElement>) => void;
        onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
        style: {
            touchAction: 'none';
            WebkitUserSelect: 'none';
            userSelect: 'none';
        };
    };
}
export interface SortableTreeProps<T extends SortableTreeItemData = SortableTreeItemData> {
    items: readonly T[];
    onMove: (event: TreeMoveEvent & {
        nextItems: T[];
    }) => void;
    onExternalDrop?: ((targetId: string, payload: unknown) => void) | undefined;
    allowNesting?: boolean | undefined;
    maxDepth?: number | undefined;
    indentPx?: number | undefined;
    'aria-label'?: string | undefined;
    className?: string | undefined;
    itemClassName?: string | undefined;
    renderItem: (item: T, meta: SortableTreeRenderMeta) => ReactNode;
}
export declare function reorderTreeItems<T extends SortableTreeItemData>(items: readonly T[], sourceId: string, targetId: string, position: TreeDropPosition, maxDepth?: number): T[];
export declare function SortableTree<T extends SortableTreeItemData = SortableTreeItemData>({ items, onMove, onExternalDrop, allowNesting, maxDepth, indentPx, 'aria-label': ariaLabel, className, itemClassName, renderItem, }: SortableTreeProps<T>): import("react").JSX.Element;
