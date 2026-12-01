import { type HTMLAttributes, type ReactNode } from 'react';
export type CardStackDirection = 'left' | 'right' | 'up' | 'down';
export interface LayeredCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onDragStart'> {
    layers?: 1 | 2 | 3 | undefined;
    stageBackground?: string | undefined;
    stageClassName?: string | undefined;
    sheetClassName?: string | undefined;
    footer?: ReactNode | undefined;
    draggablePayload?: unknown | undefined;
    onDragPayloadStart?: ((payload: unknown) => void) | undefined;
    onDragPayloadEnd?: (() => void) | undefined;
    interactive?: boolean | undefined;
}
export declare function LayeredCard({ layers, stageBackground, stageClassName, sheetClassName, footer, draggablePayload, onDragPayloadStart, onDragPayloadEnd, interactive, className, children, ...props }: LayeredCardProps): import("react").JSX.Element;
export interface CardStackItemMeta {
    index: number;
    isTop: boolean;
    isDragging: boolean;
    dragX: number;
    dragY: number;
}
export interface CardStackProps<T> {
    items: readonly T[];
    getKey: (item: T) => string;
    getLabel?: ((item: T) => string) | undefined;
    renderItem: (item: T, meta: CardStackItemMeta) => ReactNode;
    maxVisible?: number | undefined;
    swipeThreshold?: number | undefined;
    allowVerticalSwipe?: boolean | undefined;
    dropTargetSelector?: string | undefined;
    onSwipe?: ((item: T, direction: CardStackDirection) => void) | undefined;
    onCycle?: ((item: T, nextItems: T[]) => void) | undefined;
    onDropTarget?: ((item: T, targetId: string) => void) | undefined;
    empty?: ReactNode | undefined;
    'aria-label'?: string | undefined;
    className?: string | undefined;
    cardClassName?: string | undefined;
}
export declare function CardStack<T>({ items, getKey, getLabel, renderItem, maxVisible, swipeThreshold, allowVerticalSwipe, dropTargetSelector, onSwipe, onCycle, onDropTarget, empty, 'aria-label': ariaLabel, className, cardClassName, }: CardStackProps<T>): import("react").JSX.Element;
