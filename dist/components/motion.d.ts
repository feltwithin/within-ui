import { type HTMLAttributes, type ReactNode } from 'react';
export declare function useModalOpen(): boolean;
export interface AnimatedModalOutletProps {
    activeKey: string | null;
    render: (key: string) => ReactNode;
    exitMs?: number | undefined;
}
export declare function AnimatedModalOutlet({ activeKey, render, exitMs }: AnimatedModalOutletProps): import("react").JSX.Element | null;
export interface TransitionStageProps extends HTMLAttributes<HTMLDivElement> {
    stageKey?: string | number | undefined;
    variant?: 'stage' | 'enter' | 'pop' | undefined;
}
export declare function TransitionStage({ stageKey, variant, className, ...props }: TransitionStageProps): import("react").JSX.Element;
