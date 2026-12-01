import { createToolbarController, Toolbar as SdkToolbar, ToolbarButton as SdkToolbarButton, ToolbarGroup as SdkToolbarGroup, ToolbarInput as SdkToolbarInput, ToolbarLink as SdkToolbarLink, ToolbarSeparator as SdkToolbarSeparator } from '@ui-sdk/react/toolbar';
import type { ComponentProps } from 'react';
export { createToolbarController };
export interface ToolbarProps extends Omit<ComponentProps<typeof SdkToolbar>, 'className'> {
    className?: string | undefined;
}
export declare function Toolbar({ className, ...props }: ToolbarProps): import("react").JSX.Element;
export interface ToolbarButtonProps extends Omit<ComponentProps<typeof SdkToolbarButton>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarButton({ className, ...props }: ToolbarButtonProps): import("react").JSX.Element;
export interface ToolbarGroupProps extends Omit<ComponentProps<typeof SdkToolbarGroup>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarGroup({ className, ...props }: ToolbarGroupProps): import("react").JSX.Element;
export interface ToolbarLinkProps extends Omit<ComponentProps<typeof SdkToolbarLink>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarLink({ className, ...props }: ToolbarLinkProps): import("react").JSX.Element;
export interface ToolbarInputProps extends Omit<ComponentProps<typeof SdkToolbarInput>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarInput({ className, ...props }: ToolbarInputProps): import("react").JSX.Element;
export interface ToolbarSeparatorProps extends Omit<ComponentProps<typeof SdkToolbarSeparator>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps): import("react").JSX.Element;
export interface FormattingBarProps extends ToolbarProps {
}
export declare function FormattingBar({ 'aria-label': ariaLabel, className, ...props }: FormattingBarProps): import("react").JSX.Element;
