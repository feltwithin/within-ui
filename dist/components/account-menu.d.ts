export type AccountWorkspace = 'personal' | 'studio' | 'team';
export type AccountMenuAction = 'profile' | 'preferences' | 'billing' | 'help' | 'signout';
export interface AccountMenuProps {
    initial?: string | undefined;
    userLabel?: string | undefined;
    workspace?: AccountWorkspace | undefined;
    defaultWorkspace?: AccountWorkspace | undefined;
    onWorkspaceChange?: ((workspace: AccountWorkspace) => void) | undefined;
    onAction?: ((action: AccountMenuAction) => void) | undefined;
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
    side?: 'top' | 'right' | 'bottom' | 'left' | undefined;
    align?: 'start' | 'center' | 'end' | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
}
export declare function AccountMenu({ initial, userLabel, workspace: controlledWorkspace, defaultWorkspace, onWorkspaceChange, onAction, open: controlledOpen, defaultOpen, onOpenChange, side, align, disabled, className, }: AccountMenuProps): import("react").JSX.Element;
