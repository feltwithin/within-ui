import { Dialog as SdkDialog, DialogBackdrop as SdkDialogBackdrop, DialogClose as SdkDialogClose, DialogContent as SdkDialogContent, DialogDescription as SdkDialogDescription, DialogShortcut as SdkDialogShortcut, DialogTitle as SdkDialogTitle, DialogTrigger as SdkDialogTrigger } from '@ui-sdk/react/dialog';
import type { ComponentProps } from 'react';
export { SdkDialog as Dialog, SdkDialogClose as DialogClose, SdkDialogShortcut as DialogShortcut, SdkDialogTrigger as DialogTrigger, };
export interface DialogBackdropProps extends Omit<ComponentProps<typeof SdkDialogBackdrop>, 'className'> {
    className?: string | undefined;
}
export declare function DialogBackdrop({ className, ...props }: DialogBackdropProps): import("react").JSX.Element;
export interface DialogContentProps extends Omit<ComponentProps<typeof SdkDialogContent>, 'className'> {
    className?: string | undefined;
}
export declare function DialogContent({ className, ...props }: DialogContentProps): import("react").JSX.Element;
export interface DialogTitleProps extends Omit<ComponentProps<typeof SdkDialogTitle>, 'className'> {
    className?: string | undefined;
}
export declare function DialogTitle({ className, ...props }: DialogTitleProps): import("react").JSX.Element;
export interface DialogDescriptionProps extends Omit<ComponentProps<typeof SdkDialogDescription>, 'className'> {
    className?: string | undefined;
}
export declare function DialogDescription({ className, ...props }: DialogDescriptionProps): import("react").JSX.Element;
