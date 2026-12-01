import { Textarea as SdkTextarea } from '@ui-sdk/react/textarea';
import type { ComponentProps } from 'react';
export type TextareaVariant = 'default' | 'mono' | 'code';
export interface TextareaProps extends Omit<ComponentProps<typeof SdkTextarea>, 'className'> {
    variant?: TextareaVariant | undefined;
    mono?: boolean | undefined;
    className?: string | undefined;
}
export declare function Textarea({ variant, mono, spellCheck, className, ...props }: TextareaProps): import("react").JSX.Element;
