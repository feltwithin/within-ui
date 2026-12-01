import type { HTMLAttributes, ReactNode } from 'react';
import { TabsPanel, type TabsProps, type TabsTabProps } from './tabs';
export interface SettingsSidebarProps extends Omit<TabsProps, 'orientation'> {
    className?: string | undefined;
}
export declare function SettingsSidebar({ className, ...props }: SettingsSidebarProps): import("react").JSX.Element;
export interface SettingsSidebarNavProps extends HTMLAttributes<HTMLDivElement> {
    'aria-label': string;
}
export declare function SettingsSidebarNav({ 'aria-label': ariaLabel, className, children, ...props }: SettingsSidebarNavProps): import("react").JSX.Element;
export interface SettingsSidebarGroupProps extends HTMLAttributes<HTMLDivElement> {
    label?: ReactNode | undefined;
    divided?: boolean | undefined;
}
export declare function SettingsSidebarGroup({ label, divided, className, children, ...props }: SettingsSidebarGroupProps): import("react").JSX.Element;
export interface SettingsSidebarItemProps extends Omit<TabsTabProps, 'children'> {
    icon?: ReactNode | undefined;
    trailing?: ReactNode | undefined;
    children?: ReactNode | undefined;
}
export declare function SettingsSidebarItem({ icon, trailing, className, children, ...props }: SettingsSidebarItemProps): import("react").JSX.Element;
export { TabsPanel as SettingsSidebarPanel };
