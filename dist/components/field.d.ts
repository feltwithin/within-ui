import { Field as SdkField, FieldControl as SdkFieldControl, FieldDescription as SdkFieldDescription, FieldError as SdkFieldError, FieldGroup as SdkFieldGroup, FieldLabel as SdkFieldLabel, FieldLegend as SdkFieldLegend, FieldSet as SdkFieldSet, useFieldControl } from '@ui-sdk/react/field';
import { Label as SdkLabel } from '@ui-sdk/react/label';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
export { SdkFieldControl as FieldControl, useFieldControl };
export interface FieldProps extends Omit<ComponentProps<typeof SdkField>, 'className'> {
    className?: string | undefined;
}
export declare function Field({ className, ...props }: FieldProps): import("react").JSX.Element;
export interface FieldLabelProps extends Omit<ComponentProps<typeof SdkFieldLabel>, 'className'> {
    className?: string | undefined;
}
export declare function FieldLabel({ className, ...props }: FieldLabelProps): import("react").JSX.Element;
export interface FieldDescriptionProps extends Omit<ComponentProps<typeof SdkFieldDescription>, 'className'> {
    className?: string | undefined;
}
export declare function FieldDescription({ className, ...props }: FieldDescriptionProps): import("react").JSX.Element;
export interface FieldErrorProps extends Omit<ComponentProps<typeof SdkFieldError>, 'className'> {
    className?: string | undefined;
}
export declare function FieldError({ className, ...props }: FieldErrorProps): import("react").JSX.Element;
export interface FieldSetProps extends Omit<ComponentProps<typeof SdkFieldSet>, 'className'> {
    className?: string | undefined;
}
export declare function FieldSet({ className, ...props }: FieldSetProps): import("react").JSX.Element;
export interface FieldLegendProps extends Omit<ComponentProps<typeof SdkFieldLegend>, 'className'> {
    className?: string | undefined;
}
export declare function FieldLegend({ className, ...props }: FieldLegendProps): import("react").JSX.Element;
export interface FieldGroupProps extends Omit<ComponentProps<typeof SdkFieldGroup>, 'className'> {
    className?: string | undefined;
}
export declare function FieldGroup({ className, ...props }: FieldGroupProps): import("react").JSX.Element;
export interface LabelProps extends Omit<ComponentProps<typeof SdkLabel>, 'className'> {
    className?: string | undefined;
}
export declare function Label({ className, ...props }: LabelProps): import("react").JSX.Element;
export interface FormRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label: ReactNode;
    description?: ReactNode | undefined;
    error?: ReactNode | undefined;
    htmlFor?: string | undefined;
    control: ReactNode;
    align?: 'center' | 'start' | undefined;
}
export declare function FormRow({ label, description, error, htmlFor, control, align, className, ...props }: FormRowProps): import("react").JSX.Element;
