import { type ButtonProps, type ButtonSize, type ButtonVariant } from './button';
export type IconButtonSize = ButtonSize;
export type IconButtonShape = 'square' | 'round';
export interface IconButtonProps extends Omit<ButtonProps, 'size' | 'variant'> {
    'aria-label': string;
    variant?: ButtonVariant | undefined;
    size?: IconButtonSize | undefined;
    shape?: IconButtonShape | undefined;
}
export declare function IconButton({ variant, size, shape, className, ...props }: IconButtonProps): import("react").JSX.Element;
