import { type Klass, type LexicalEditor, type LexicalNode, type TextFormatType } from 'lexical';
import { type FocusEvent, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { type RichEditorHighlight } from './highlights-plugin';
import { type MathDelimiters } from './math-node';
export type RichEditorVariant = 'well' | 'canvas' | 'mono' | 'code';
export type RichEditorFormat = 'markdown' | 'plain';
export interface RichEditorHandle {
    focus: () => void;
    getText: () => string;
    getMarkdown: () => string;
    setValue: (next: string) => void;
    insertText: (text: string) => void;
    wrapSelection: (before: string, after: string) => void;
    replaceRange: (start: number, end: number, replacement?: string) => void;
    insertTable: (rows?: number, columns?: number) => void;
    insertMath: (tex?: string, display?: boolean) => void;
    formatText: (format: TextFormatType) => void;
    getSelectionRange: () => {
        start: number;
        end: number;
    } | null;
    getRootElement: () => HTMLElement | null;
    getEditor: () => LexicalEditor;
}
export interface RichEditorProps {
    value?: string | undefined;
    defaultValue?: string | undefined;
    onChange?: ((value: string, plainText: string) => void) | undefined;
    format?: RichEditorFormat | undefined;
    variant?: RichEditorVariant | undefined;
    placeholder?: string | undefined;
    disabled?: boolean | undefined;
    readOnly?: boolean | undefined;
    autoFocus?: boolean | undefined;
    enableTables?: boolean | undefined;
    enableMarkdown?: boolean | undefined;
    mathDelimiters?: MathDelimiters | undefined;
    highlights?: RichEditorHighlight[] | undefined;
    onHighlightClick?: ((highlight: RichEditorHighlight) => void) | undefined;
    onSelectionOffsetChange?: ((offset: number) => void) | undefined;
    onPasteImage?: ((file: File) => void) | undefined;
    onKeyDown?: ((event: KeyboardEvent<HTMLDivElement>) => void) | undefined;
    onFocus?: ((event: FocusEvent<HTMLDivElement>) => void) | undefined;
    onBlur?: ((event: FocusEvent<HTMLDivElement>) => void) | undefined;
    extraNodes?: ReadonlyArray<Klass<LexicalNode>> | undefined;
    children?: ReactNode | undefined;
    editorRef?: Ref<RichEditorHandle> | undefined;
    className?: string | undefined;
    contentClassName?: string | undefined;
    id?: string | undefined;
    'aria-label'?: string | undefined;
    'aria-labelledby'?: string | undefined;
    'data-testid'?: string | undefined;
}
export declare function RichEditor({ value, defaultValue, onChange, format, variant, placeholder, disabled, readOnly, autoFocus, enableTables, enableMarkdown, mathDelimiters, highlights, onHighlightClick, onSelectionOffsetChange, onPasteImage, onKeyDown, onFocus, onBlur, extraNodes, children, editorRef, className, contentClassName, id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'data-testid': dataTestId, }: RichEditorProps): import("react").JSX.Element;
