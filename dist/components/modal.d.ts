import type { ReactNode } from 'react';
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';
export interface ModalProps {
    open?: boolean | undefined;
    onClose: () => void;
    title?: ReactNode | undefined;
    titleIcon?: ReactNode | undefined;
    headerRight?: ReactNode | undefined;
    footer?: ReactNode | undefined;
    size?: ModalSize | undefined;
    testId?: string | undefined;
    closeTestId?: string | undefined;
    className?: string | undefined;
    bodyClassName?: string | undefined;
    backdropClassName?: string | undefined;
    children: ReactNode;
}
export declare function Modal({ open, onClose, title, titleIcon, headerRight, footer, size, testId, closeTestId, className, bodyClassName, backdropClassName, children, }: ModalProps): import("react").JSX.Element;
