import { Separator as SdkSeparator } from '@ui-sdk/react/separator';
import type { ComponentProps } from 'react';
export interface SeparatorProps extends Omit<ComponentProps<typeof SdkSeparator>, 'className'> {
    className?: string | undefined;
}
export declare function Separator({ className, ...props }: SeparatorProps): import("react").JSX.Element;
