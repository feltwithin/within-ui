import { type HTMLAttributes, type ReactNode } from 'react';
/** A point in viewport coordinates with the height of the line it sits on (a caret, a link, a pointer). */
export interface FloatingAnchor {
    x: number;
    y: number;
    height: number;
}
export type FloatingSide = 'top' | 'bottom';
export interface FloatingPreviewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Read on every animation frame, so the preview follows scrolling and typing. `null` closes it. */
    anchor: (() => FloatingAnchor | null) | null;
    side?: FloatingSide | undefined;
    /** Gap between the anchor's line and the preview. */
    offset?: number | undefined;
    /** Smallest distance kept from the viewport edge. */
    padding?: number | undefined;
    children: ReactNode;
}
export interface Spring {
    value: number;
    velocity: number;
}
/** Advances a damped spring toward `target` by `dt` seconds (semi-implicit Euler). */
export declare function stepSpring(s: Spring, target: number, dt: number, stiffness?: number, damping?: number): Spring;
/** Where the preview's top-left goes: centred on the anchor, above its line, flipped below or clamped when it would leave the viewport. */
export declare function placeFloating(anchor: FloatingAnchor, size: {
    width: number;
    height: number;
}, viewport: {
    width: number;
    height: number;
}, side?: FloatingSide, offset?: number, padding?: number): {
    x: number;
    y: number;
    side: FloatingSide;
};
/**
 * A card that floats beside a moving anchor on a spring and leans into its velocity.
 * Use it for caret previews (math, live links) and hover cards.
 */
export declare function FloatingPreview({ anchor, side, offset, padding, className, style, children, ...props }: FloatingPreviewProps): import("react").ReactPortal | null;
