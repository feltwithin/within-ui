import { type HTMLAttributes, type ReactNode } from 'react';
export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
    /** Enable progressive feathered backdrop blur behind the bar. Default: true. */
    blur?: boolean | undefined;
    /** Sticky positioning at top of scroll container. Default: true. */
    sticky?: boolean | undefined;
    /** Whether the page has scrolled into compact/alternate mode. Sets data-scrolled="". */
    scrolled?: boolean | undefined;
    /** Optional alternate content shown when `scrolled` is true, cross-fading smoothly with `children`. */
    scrolledContent?: ReactNode | undefined;
    /** Optional className for the inner content row. */
    contentClassName?: string | undefined;
    className?: string | undefined;
}
export declare const TopBar: import("react").ForwardRefExoticComponent<TopBarProps & import("react").RefAttributes<HTMLElement>>;
