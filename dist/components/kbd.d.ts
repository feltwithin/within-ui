import type { HTMLAttributes } from 'react';
export type KbdTone = 'default' | 'inverted';
export interface KbdProps extends HTMLAttributes<HTMLElement> {
    tone?: KbdTone | undefined;
}
export declare function Kbd({ tone, className, ...props }: KbdProps): import("react").JSX.Element;
