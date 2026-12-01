export type RichEditorHighlightTone = 'provenance' | 'cloze-hint' | 'cloze-active' | 'entity-a' | 'entity-b' | 'coach' | 'deck' | 'operator';
export interface RichEditorHighlight {
    id: string;
    start: number;
    end: number;
    tone: RichEditorHighlightTone;
    label?: string;
}
export declare function HighlightsPlugin({ highlights, onHighlightClick, }: {
    highlights?: RichEditorHighlight[] | undefined;
    onHighlightClick?: ((highlight: RichEditorHighlight) => void) | undefined;
}): null;
