import { createFileInputController, FileInput as SdkFileInput, FileInputDropzone as SdkFileInputDropzone, FileInputItem as SdkFileInputItem, FileInputItemRemove as SdkFileInputItemRemove, FileInputList as SdkFileInputList, FileInputTrigger as SdkFileInputTrigger, formatFileSize } from '@ui-sdk/react/file-input';
import type { ComponentProps, ReactNode } from 'react';
export { createFileInputController, formatFileSize };
export interface FileInputProps extends Omit<ComponentProps<typeof SdkFileInput>, 'className'> {
    className?: string | undefined;
}
export declare function FileInput({ className, ...props }: FileInputProps): import("react").JSX.Element;
export interface FileDropzoneProps extends Omit<ComponentProps<typeof SdkFileInputDropzone>, 'className'> {
    className?: string | undefined;
}
export declare function FileDropzone({ className, ...props }: FileDropzoneProps): import("react").JSX.Element;
export interface FileUploadTriggerProps extends Omit<ComponentProps<typeof SdkFileInputTrigger>, 'className'> {
    className?: string | undefined;
}
export declare function FileUploadTrigger({ className, ...props }: FileUploadTriggerProps): import("react").JSX.Element;
export interface FileUploadListProps extends Omit<ComponentProps<typeof SdkFileInputList>, 'className'> {
    className?: string | undefined;
}
export declare function FileUploadList({ className, ...props }: FileUploadListProps): import("react").JSX.Element;
export interface FileUploadItemProps extends Omit<ComponentProps<typeof SdkFileInputItem>, 'className'> {
    className?: string | undefined;
}
export declare function FileUploadItem({ className, ...props }: FileUploadItemProps): import("react").JSX.Element;
export interface FileUploadItemRemoveProps extends Omit<ComponentProps<typeof SdkFileInputItemRemove>, 'className'> {
    className?: string | undefined;
}
export declare function FileUploadItemRemove({ className, children, ...props }: FileUploadItemRemoveProps): import("react").JSX.Element;
export interface FileUploadProps extends Omit<FileInputProps, 'children'> {
    prompt?: ReactNode | undefined;
    hint?: ReactNode | undefined;
    browseLabel?: ReactNode | undefined;
    listLabel?: string | undefined;
    showList?: boolean | undefined;
    dropzoneClassName?: string | undefined;
}
export declare function FileUpload({ prompt, hint, browseLabel, listLabel, showList, dropzoneClassName, ...props }: FileUploadProps): import("react").JSX.Element;
