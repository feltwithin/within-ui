import { Popover as SdkPopover, PopoverArrow as SdkPopoverArrow, PopoverClose as SdkPopoverClose, PopoverContent as SdkPopoverContent, PopoverDescription as SdkPopoverDescription, PopoverTitle as SdkPopoverTitle, PopoverTrigger as SdkPopoverTrigger } from '@ui-sdk/react/popover';
import type { ComponentProps } from 'react';
export { SdkPopover as Popover, SdkPopoverClose as PopoverClose, SdkPopoverTrigger as PopoverTrigger, };
export interface PopoverArrowProps extends Omit<ComponentProps<typeof SdkPopoverArrow>, 'className'> {
    className?: string | undefined;
}
export declare function PopoverArrow({ className, ...props }: PopoverArrowProps): import("react").JSX.Element;
export interface PopoverContentProps extends Omit<ComponentProps<typeof SdkPopoverContent>, 'className'> {
    className?: string | undefined;
    arrow?: boolean | undefined;
}
export declare function PopoverContent({ className, arrow, sideOffset, collisionPadding, arrowPadding, children, ...props }: PopoverContentProps): import("react").JSX.Element;
export interface PopoverTitleProps extends Omit<ComponentProps<typeof SdkPopoverTitle>, 'className'> {
    className?: string | undefined;
}
export declare function PopoverTitle({ className, ...props }: PopoverTitleProps): import("react").JSX.Element;
export interface PopoverDescriptionProps extends Omit<ComponentProps<typeof SdkPopoverDescription>, 'className'> {
    className?: string | undefined;
}
export declare function PopoverDescription({ className, ...props }: PopoverDescriptionProps): import("react").JSX.Element;
