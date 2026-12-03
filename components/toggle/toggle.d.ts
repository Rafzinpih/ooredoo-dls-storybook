import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface ToggleProps extends Omit<React.ComponentProps<typeof ToggleGroupPrimitive.Root>, "type" | "value" | "defaultValue" | "onValueChange"> {
    /** Selected option value (Figma: `Selected=Left|Right`). */
    value?: string;
    /** Initial option when uncontrolled. */
    defaultValue?: string;
    /** Called with the new value. Clicking the selected option does NOT clear it. */
    onValueChange?: (value: string) => void;
    /** `ToggleItem`s. */
    children: React.ReactNode;
}
/** Segmented choice between 2–3 options that switches a view or setting immediately. */
declare function Toggle({ className, value, defaultValue, onValueChange, children, ...props }: ToggleProps): React.JSX.Element;
/** One option of a `Toggle`. `children` is the option text (Figma: `Label`). */
declare function ToggleItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>): React.JSX.Element;
export { Toggle, ToggleItem };
