export type BubbleSide = 'top' | 'bottom' | 'left' | 'right';
export interface BubblePathOptions {
    width: number;
    height: number;
    radius: number;
    side?: BubbleSide | undefined;
    arrow?: boolean | undefined;
    arrowOffset?: number | undefined;
    arrowWidth?: number | undefined;
    arrowHeight?: number | undefined;
}
export declare function buildBubblePath({ width, height, radius, side, arrow, arrowOffset, arrowWidth, arrowHeight, }: BubblePathOptions): string;
