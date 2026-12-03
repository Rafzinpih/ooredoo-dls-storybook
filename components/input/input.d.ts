import { FieldStatus } from './field-parts';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface InputProps extends Omit<React.ComponentProps<"input">, "size"> {
    /** Field label (Figma: `Label` + `Show Label`). Shown above the box once the field has a value. */
    label?: React.ReactNode;
    /** Helper text under the box (Figma: `Hint` + `Show Helper Text`). Turns red/green with `status`. */
    hint?: React.ReactNode;
    /** Validation result (Figma: `State=Error` / `State=Success`). Error also sets `aria-invalid`. */
    status?: FieldStatus;
    /** Icon at the start of the box (Figma: `Show Leading Icon` + icon). Phosphor icon, 24 px. */
    leadingIcon?: React.ReactNode;
    /** Anything at the end of the box: icon, payment-method logo… (Figma: `Show Trailing Icon` + `Close` / `Payment Method`). */
    trailingIcon?: React.ReactNode;
    /** Shows a clear (×) button while the field has a value (Figma: `Close` icon). Works controlled and uncontrolled. */
    clearable?: boolean;
    /** Called after the clear button empties the field (implies `clearable`). */
    onClear?: () => void;
    /** Accessible name for the clear button. @default "Clear" */
    clearLabel?: string;
    /** Class for the outer wrapper (label + box + hint). `className` goes on the `<input>`. */
    wrapperClassName?: string;
}
/**
 * Single-line text field with label, hint and status. Use it for names, numbers, e-mail,
 * phone, codes. For several lines use `Textarea`; to pick from a list use `Dropdown`;
 * for site search use `Search`.
 */
declare function Input({ label, hint, status, leadingIcon, trailingIcon, clearable, onClear, clearLabel, wrapperClassName, className, id, placeholder, disabled, value, defaultValue, onChange, ...props }: InputProps): React.JSX.Element;
export { Input };
