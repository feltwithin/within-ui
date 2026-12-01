import type { HTMLAttributes, ReactNode } from 'react';
export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
    label: ReactNode;
    value: ReactNode;
    hint?: ReactNode | undefined;
    icon?: ReactNode | undefined;
    variant?: 'raised' | 'well' | undefined;
}
export declare function StatCard({ label, value, hint, icon, variant, className, ...props }: StatCardProps): import("react").JSX.Element;
