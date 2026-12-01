import { type ReactNode } from 'react';
import { type ButtonProps } from './button';
export interface CopyButtonProps extends Omit<ButtonProps, 'onClick' | 'value'> {
    value: string | (() => string | Promise<string>);
    label?: ReactNode | undefined;
    copiedLabel?: ReactNode | undefined;
    iconOnly?: boolean | undefined;
    feedbackMs?: number | undefined;
    onCopied?: (() => void) | undefined;
}
export declare function CopyButton({ value, label, copiedLabel, iconOnly, feedbackMs, onCopied, ...props }: CopyButtonProps): import("react").JSX.Element;
