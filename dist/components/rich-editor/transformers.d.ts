import { type MultilineElementTransformer, type Transformer } from '@lexical/markdown';
import { type MathDelimiters } from './math-node';
export declare const TABLE_TRANSFORMER: MultilineElementTransformer;
export declare function createWithinMarkdownTransformers(delimiters?: MathDelimiters): Transformer[];
export declare const WITHIN_MARKDOWN_TRANSFORMERS: Transformer[];
export declare function exportWithinMarkdown(delimiters?: MathDelimiters): string;
export declare function importWithinMarkdown(markdown: string, delimiters?: MathDelimiters): void;
