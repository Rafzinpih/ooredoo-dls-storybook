import { FieldStatus } from '../input/field-parts';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface TextareaProps extends React.ComponentProps<"textarea"> {
    /** Field label (Figma: `Label` + `Show Label`). Shown above the box once the field has a value. */
    label?: React.ReactNode;
    /** Helper text under the box (Figma: `Show Helper Text`). */
    hint?: React.ReactNode;
    /** Validation result (Figma: `State=Error` / `State=Success`). */
    status?: FieldStatus;
    /** Icon in the top-end corner (Figma: `Show Trailing Icon` + `Close` / `Check`). */
    trailingIcon?: React.ReactNode;
    /** Shows "12 / 200" under the box; needs `maxLength` (Figma: `Show Counter`). */
    showCounter?: boolean;
    /** Class for the outer wrapper. `className` goes on the `<textarea>`. */
    wrapperClassName?: string;
}
/**
 * Multi-line text field for messages, comments and feedback. For one line use `Input`.
 */
declare function Textarea({ label, hint, status, trailingIcon, showCounter, wrapperClassName, className, id, placeholder, disabled, maxLength, value, defaultValue, onChange, rows, ...props }: TextareaProps): React.JSX.Element;
export { Textarea };
