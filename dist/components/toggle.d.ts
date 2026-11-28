import { Toggle as SdkToggle, ToggleGroup as SdkToggleGroup, ToggleIcon as SdkToggleIcon } from '@ui-sdk/react/toggle';
import type { ComponentProps } from 'react';
export interface ToggleProps extends Omit<ComponentProps<typeof SdkToggle>, 'className'> {
    className?: string | undefined;
}
export declare function Toggle({ className, ...props }: ToggleProps): import("react").JSX.Element;
export interface ToggleGroupProps extends Omit<ComponentProps<typeof SdkToggleGroup>, 'className'> {
    className?: string | undefined;
}
export declare function ToggleGroup({ className, ...props }: ToggleGroupProps): import("react").JSX.Element;
export { SdkToggleIcon as ToggleIcon };
