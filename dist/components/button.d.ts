import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ComponentProps } from 'react';
export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'pill' | 'success' | 'danger' | 'warning' | 'info';
export type ButtonSize = 'xs' | 'sm' | 'md';
type SdkButtonProps = ComponentProps<typeof SdkButton>;
export interface ButtonProps extends Omit<SdkButtonProps, 'className'> {
    variant?: ButtonVariant | undefined;
    size?: ButtonSize | undefined;
    staticPress?: boolean | undefined;
    className?: string | undefined;
}
export declare function Button({ variant, size, staticPress, className, ...props }: ButtonProps): import("react").JSX.Element;
export {};
