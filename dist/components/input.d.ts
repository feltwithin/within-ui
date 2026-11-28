import { createInputController, Input as SdkInput, InputClear as SdkInputClear, InputGroup as SdkInputGroup } from '@ui-sdk/react/input';
import type { ComponentProps, ReactNode } from 'react';
export { createInputController };
export interface InputProps extends Omit<ComponentProps<typeof SdkInput>, 'className'> {
    className?: string | undefined;
}
export declare function Input({ className, ...props }: InputProps): import("react").JSX.Element;
export interface InputGroupProps extends Omit<ComponentProps<typeof SdkInputGroup>, 'className'> {
    className?: string | undefined;
}
export declare function InputGroup({ className, ...props }: InputGroupProps): import("react").JSX.Element;
export interface InputClearProps extends Omit<ComponentProps<typeof SdkInputClear>, 'className'> {
    className?: string | undefined;
}
export declare function InputClear({ className, children, ...props }: InputClearProps): import("react").JSX.Element;
export interface SearchInputProps extends Omit<InputProps, 'type'> {
    shortcut?: ReactNode | undefined;
    clearLabel?: string | undefined;
    groupClassName?: string | undefined;
}
export declare function SearchInput({ shortcut, clearLabel, groupClassName, className, ...props }: SearchInputProps): import("react").JSX.Element;
