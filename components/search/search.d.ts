import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface SearchProps extends Omit<React.ComponentProps<"input">, "type" | "size"> {
    /**
     * Which surface it sits on (Figma: `View`). "first-level" = on white, "second-level" = on a grey
     * section (slightly tinted box). Figma `View=Scroll` (sticky header) isn't built yet.
     * @default "first-level"
     */
    view?: "first-level" | "second-level";
    /** Accessible name for the clear button. @default "Clear search" */
    clearLabel?: string;
    /** Called after the clear button empties the field. */
    onClear?: () => void;
    /** Class for the box. `className` goes on the `<input>`. */
    wrapperClassName?: string;
}
/** Search box for finding pages, products or help topics. For a form field, use `Input`. */
declare function Search({ view, clearLabel, onClear, wrapperClassName, className, placeholder, disabled, onChange, value, defaultValue, ...props }: SearchProps): React.JSX.Element;
export { Search };
