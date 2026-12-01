export interface CaretRect {
    x: number;
    y: number;
    height: number;
}
/** Viewport position of the caret at `index` in a textarea or text input, measured with a hidden mirror. */
export declare function caretRect(field: HTMLTextAreaElement | HTMLInputElement, index?: number): CaretRect;
