import { AlertDialog as SdkAlertDialog, AlertDialogBackdrop as SdkAlertDialogBackdrop, AlertDialogClose as SdkAlertDialogClose, AlertDialogContent as SdkAlertDialogContent, AlertDialogDescription as SdkAlertDialogDescription, AlertDialogShortcut as SdkAlertDialogShortcut, AlertDialogTitle as SdkAlertDialogTitle, AlertDialogTrigger as SdkAlertDialogTrigger, confirm, createAlertDialogController, createConfirm } from '@ui-sdk/react/alert-dialog';
import type { ComponentProps, ReactNode } from 'react';
export { confirm, createAlertDialogController, createConfirm, SdkAlertDialog as AlertDialog, SdkAlertDialogClose as AlertDialogClose, SdkAlertDialogShortcut as AlertDialogShortcut, SdkAlertDialogTrigger as AlertDialogTrigger, };
export interface AlertDialogBackdropProps extends Omit<ComponentProps<typeof SdkAlertDialogBackdrop>, 'className'> {
    className?: string | undefined;
}
export declare function AlertDialogBackdrop({ className, ...props }: AlertDialogBackdropProps): import("react").JSX.Element;
export interface AlertDialogContentProps extends Omit<ComponentProps<typeof SdkAlertDialogContent>, 'className'> {
    className?: string | undefined;
}
export declare function AlertDialogContent({ className, ...props }: AlertDialogContentProps): import("react").JSX.Element;
export interface AlertDialogTitleProps extends Omit<ComponentProps<typeof SdkAlertDialogTitle>, 'className'> {
    className?: string | undefined;
}
export declare function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps): import("react").JSX.Element;
export interface AlertDialogDescriptionProps extends Omit<ComponentProps<typeof SdkAlertDialogDescription>, 'className'> {
    className?: string | undefined;
}
export declare function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps): import("react").JSX.Element;
export interface ConfirmDialogProps {
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
    trigger?: ReactNode | undefined;
    title: ReactNode;
    description?: ReactNode | undefined;
    children?: ReactNode | undefined;
    cancelLabel?: ReactNode | undefined;
    confirmLabel?: ReactNode | undefined;
    tone?: 'danger' | 'primary' | undefined;
    pending?: boolean | undefined;
    confirmDisabled?: boolean | undefined;
    onConfirm: () => void | Promise<void>;
    className?: string | undefined;
}
export declare function ConfirmDialog({ open, defaultOpen, onOpenChange, trigger, title, description, children, cancelLabel, confirmLabel, tone, pending, confirmDisabled, onConfirm, className, }: ConfirmDialogProps): import("react").JSX.Element;
