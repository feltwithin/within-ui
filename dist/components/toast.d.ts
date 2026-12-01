import { createToaster, toast, Toast as SdkToast, ToastAction as SdkToastAction, ToastClose as SdkToastClose, ToastDescription as SdkToastDescription, ToastRegion as SdkToastRegion, ToastTitle as SdkToastTitle } from '@ui-sdk/react/toast';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
export { createToaster, toast };
export interface ToastRegionProps extends Omit<ComponentProps<typeof SdkToastRegion>, 'className'> {
    className?: string | undefined;
}
export declare function ToastRegion({ side, align, className, children, ...props }: ToastRegionProps): import("react").JSX.Element;
export interface ToastProps extends Omit<ComponentProps<typeof SdkToast>, 'className'> {
    className?: string | undefined;
}
export declare function Toast({ className, ...props }: ToastProps): import("react").JSX.Element;
export interface ToastTitleProps extends Omit<ComponentProps<typeof SdkToastTitle>, 'className'> {
    className?: string | undefined;
}
export declare function ToastTitle({ className, ...props }: ToastTitleProps): import("react").JSX.Element;
export interface ToastDescriptionProps extends Omit<ComponentProps<typeof SdkToastDescription>, 'className'> {
    className?: string | undefined;
}
export declare function ToastDescription({ className, ...props }: ToastDescriptionProps): import("react").JSX.Element;
export interface ToastActionProps extends Omit<ComponentProps<typeof SdkToastAction>, 'className'> {
    className?: string | undefined;
}
export declare function ToastAction({ className, ...props }: ToastActionProps): import("react").JSX.Element;
export interface ToastCloseProps extends Omit<ComponentProps<typeof SdkToastClose>, 'className'> {
    className?: string | undefined;
}
export declare function ToastClose({ className, children, ...props }: ToastCloseProps): import("react").JSX.Element;
export type StatusBannerTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export interface StatusBannerProps extends HTMLAttributes<HTMLDivElement> {
    tone?: StatusBannerTone | undefined;
    floating?: boolean | undefined;
    open?: boolean | undefined;
    action?: ReactNode | undefined;
}
export declare function StatusBanner({ tone, floating, open, action, className, children, ...props }: StatusBannerProps): import("react").JSX.Element | null;
