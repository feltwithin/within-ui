export type WithinTheme = 'paper' | 'ink';
export type WithinThemePreference = WithinTheme | 'system';
export declare function readWithinThemePreference(): WithinThemePreference;
export declare function readWithinTheme(): WithinTheme;
export declare function applyWithinThemePreference(pref: WithinThemePreference): void;
export declare function applyWithinTheme(theme: WithinTheme): void;
export declare function useWithinTheme(): {
    theme: WithinTheme;
    setTheme: (next: WithinTheme) => void;
    preference: WithinThemePreference;
    setPreference: (next: WithinThemePreference) => void;
};
export interface ThemeToggleProps {
    className?: string | undefined;
}
export declare function ThemeToggle({ className }: ThemeToggleProps): import("react").JSX.Element;
