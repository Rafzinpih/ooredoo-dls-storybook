import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export type FieldStatus = "error" | "success";
/**
 * The field box look (border, background, focus ring, status colours) from the Figma
 * input-field tokens. Put it on the element that draws the box. State comes from:
 *   focus  → :focus-within (or data-focus for Storybook)
 *   hover  → :hover        (or data-hover)
 *   status → data-status="error" | "success"
 *   disabled → data-disabled
 */
export declare const fieldBoxClasses: string;
/** Native input/textarea inside the box: no own chrome, Figma "Inputs/Text" styles. */
export declare const fieldControlClasses: string;
/** Field label (Figma "Label", style Inputs/Label/Label). */
export declare function FieldLabel({ className, ...props }: React.ComponentProps<"label">): React.JSX.Element;
/**
 * Hint / helper text under the field (Figma "Helper text"). Error = semibold + warning icon,
 * success = green. Status text uses the darker, accessible role colours (theme-mapping Q3).
 */
export declare function FieldHint({ status, className, children, ...props }: React.ComponentProps<"p"> & {
    status?: FieldStatus;
}): React.JSX.Element;
/** ids for label/hint wiring (aria-labelledby, aria-describedby). */
export declare function useFieldIds(id?: string): {
    controlId: string;
    labelId: string;
    hintId: string;
};
