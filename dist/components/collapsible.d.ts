import { Collapsible as SdkCollapsible, CollapsiblePanel as SdkCollapsiblePanel, CollapsibleTrigger as SdkCollapsibleTrigger, createCollapsibleController } from '@ui-sdk/react/collapsible';
import type { ComponentProps, ReactNode } from 'react';
export { createCollapsibleController };
export interface CollapsibleProps extends Omit<ComponentProps<typeof SdkCollapsible>, 'className'> {
    className?: string | undefined;
}
export declare function Collapsible({ className, ...props }: CollapsibleProps): import("react").JSX.Element;
export interface CollapsibleTriggerProps extends Omit<ComponentProps<typeof SdkCollapsibleTrigger>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function CollapsibleTrigger({ className, children, ...props }: CollapsibleTriggerProps): import("react").JSX.Element;
export interface CollapsiblePanelProps extends Omit<ComponentProps<typeof SdkCollapsiblePanel>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function CollapsiblePanel({ className, children, ...props }: CollapsiblePanelProps): import("react").JSX.Element;
