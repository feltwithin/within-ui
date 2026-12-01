import type { HTMLAttributes, ReactNode } from 'react';
export interface SettingSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title?: ReactNode | undefined;
    description?: ReactNode | undefined;
}
export declare function SettingSection({ title, description, className, children, ...props }: SettingSectionProps): import("react").JSX.Element;
export interface SettingRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title: ReactNode;
    description?: ReactNode | undefined;
    control?: ReactNode | undefined;
}
export declare function SettingRow({ title, description, control, className, children, ...props }: SettingRowProps): import("react").JSX.Element;
