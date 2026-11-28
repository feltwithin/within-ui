import { createSegmentedControlController, SegmentedControl as SdkSegmentedControl, SegmentedControlIndicator as SdkSegmentedControlIndicator, SegmentedControlItem as SdkSegmentedControlItem } from '@ui-sdk/react/segmented-control';
import type { ComponentProps, ReactNode } from 'react';
export { createSegmentedControlController };
export interface SegmentedControlProps extends Omit<ComponentProps<typeof SdkSegmentedControl>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function SegmentedControl({ className, children, ...props }: SegmentedControlProps): import("react").JSX.Element;
export interface SegmentedControlIndicatorProps extends Omit<ComponentProps<typeof SdkSegmentedControlIndicator>, 'className'> {
    className?: string | undefined;
}
export declare function SegmentedControlIndicator({ className, ...props }: SegmentedControlIndicatorProps): import("react").JSX.Element;
export interface SegmentedControlItemProps extends Omit<ComponentProps<typeof SdkSegmentedControlItem>, 'className'> {
    className?: string | undefined;
    size?: 'sm' | 'md' | undefined;
}
export declare function SegmentedControlItem({ size, className, ...props }: SegmentedControlItemProps): import("react").JSX.Element;
