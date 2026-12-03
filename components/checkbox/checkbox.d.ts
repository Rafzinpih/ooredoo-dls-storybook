import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface CheckboxProps extends React.ComponentProps<typeof CheckboxPrimitive.Root> {
    /** Optional visible label next to the box (otherwise give it an `aria-label` or wrap it in a `<label>`). */
    label?: React.ReactNode;
}
/** Turn one option on or off, or pick several options from a list. For one choice of many, use `RadioGroup`. */
declare function Checkbox({ className, label, id, ...props }: CheckboxProps): React.JSX.Element;
export { Checkbox };
