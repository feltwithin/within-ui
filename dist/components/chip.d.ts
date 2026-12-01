import type { ButtonHTMLAttributes, ReactNode } from 'react';
export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    active?: boolean | undefined;
    icon?: ReactNode | undefined;
    onRemove?: (() => void) | undefined;
    removeLabel?: string | undefined;
}
export declare function Chip({ active, icon, onRemove, removeLabel, className, children, onClick, ...props }: ChipProps): import("react").JSX.Element;
