import { Switch as SdkSwitch, SwitchThumb as SdkSwitchThumb } from '@ui-sdk/react/switch';
import type { ComponentProps } from 'react';
export interface SwitchProps extends Omit<ComponentProps<typeof SdkSwitch>, 'className' | 'children'> {
    className?: string | undefined;
}
export declare function Switch({ className, ...props }: SwitchProps): import("react").JSX.Element;
export interface SwitchThumbProps extends Omit<ComponentProps<typeof SdkSwitchThumb>, 'className'> {
    className?: string | undefined;
}
export declare function SwitchThumb({ className, ...props }: SwitchThumbProps): import("react").JSX.Element;
