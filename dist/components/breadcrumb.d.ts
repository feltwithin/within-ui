import type { AnchorHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
}
export declare function Breadcrumb({ 'aria-label': ariaLabel, className, ...props }: BreadcrumbProps): import("react").JSX.Element;
export interface BreadcrumbListProps extends HTMLAttributes<HTMLOListElement> {
}
export declare function BreadcrumbList({ className, ...props }: BreadcrumbListProps): import("react").JSX.Element;
export interface BreadcrumbItemProps extends LiHTMLAttributes<HTMLLIElement> {
}
export declare function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps): import("react").JSX.Element;
export interface BreadcrumbLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    asButton?: boolean | undefined;
    onPress?: (() => void) | undefined;
}
export declare function BreadcrumbLink({ asButton, onPress, onClick, href, className, children, ...props }: BreadcrumbLinkProps): import("react").JSX.Element;
export interface BreadcrumbPageProps extends HTMLAttributes<HTMLSpanElement> {
}
export declare function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps): import("react").JSX.Element;
export interface BreadcrumbSeparatorProps extends LiHTMLAttributes<HTMLLIElement> {
    children?: ReactNode | undefined;
}
export declare function BreadcrumbSeparator({ children, className, ...props }: BreadcrumbSeparatorProps): import("react").JSX.Element;
export interface BreadcrumbEllipsisProps extends HTMLAttributes<HTMLSpanElement> {
}
export declare function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps): import("react").JSX.Element;
