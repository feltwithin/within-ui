export type PopupBubbleTone = 'overlay' | 'tooltip';
export interface PopupBubbleProps {
    tone?: PopupBubbleTone | undefined;
    arrow?: boolean | undefined;
    arrowWidth?: number | undefined;
    arrowHeight?: number | undefined;
}
export declare function PopupBubble({ tone, arrow, arrowWidth, arrowHeight, }: PopupBubbleProps): import("react").JSX.Element;
