import { Select as SelectPrimitive } from 'radix-ui';
import { FieldStatus } from '../input/field-parts';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface DropdownProps extends React.ComponentProps<typeof SelectPrimitive.Root> {
    /** Field label (Figma: Label). Shown once a value is chosen. */
    label?: React.ReactNode;
    /** Text while nothing is chosen. Defaults to the label. */
    placeholder?: React.ReactNode;
    /** Helper text under the field (Figma: `Show Helper Text`). */
    hint?: React.ReactNode;
    /** Validation result (Figma: `State=Error` / `State=Success`). */
    status?: FieldStatus;
    /** Icon at the start of the field (Figma: `Show Leading Icon`). */
    leadingIcon?: React.ReactNode;
    /** id for the trigger button (also wires the label). */
    id?: string;
    /** Class for the outer wrapper. */
    className?: string;
    /** Class for the trigger (the field box). */
    triggerClassName?: string;
    /** The options: `DropdownItem`, optionally grouped with `DropdownGroup` + `DropdownLabel`. */
    children: React.ReactNode;
}
/**
 * Pick one option from a list. Use for 5+ options or when space is tight.
 * For 2 options use `Toggle`, for a few visible options use `RadioGroup`.
 */
declare function Dropdown({ label, placeholder, hint, status, leadingIcon, id, className, triggerClassName, disabled, children, value, defaultValue, onValueChange, ...props }: DropdownProps): React.JSX.Element;
export interface DropdownItemProps extends React.ComponentProps<typeof SelectPrimitive.Item> {
    /** Second line under the title (Figma list item "Subtitle"). */
    description?: React.ReactNode;
    /** Icon shown in a tinted tile before the text (Figma "Framed Icon"). */
    icon?: React.ReactNode;
}
/** One option. `children` is the title; the field shows the title once chosen. */
declare function DropdownItem({ className, children, description, icon, ...props }: DropdownItemProps): React.JSX.Element;
/** Groups items under a `DropdownLabel`. */
declare function DropdownGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>): React.JSX.Element;
/** Section title inside the list (Figma "Title", style Lb2 Uppercase). */
declare function DropdownLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>): React.JSX.Element;
export { Dropdown, DropdownItem, DropdownGroup, DropdownLabel };
