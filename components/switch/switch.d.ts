import { Switch as SwitchPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface SwitchProps extends React.ComponentProps<typeof SwitchPrimitive.Root> {
    /** Optional visible label next to the switch (otherwise give it an `aria-label`). */
    label?: React.ReactNode;
}
/**
 * On/off setting that applies immediately (e.g. "Data roaming"). Figma: `Selected` → `checked`,
 * `State=Disabled` → `disabled`. For choices that need a Save button, use `Checkbox`.
 * @draft The Figma component is marked "(draft)".
 */
declare function Switch({ className, label, id, ...props }: SwitchProps): React.JSX.Element;
export { Switch };
