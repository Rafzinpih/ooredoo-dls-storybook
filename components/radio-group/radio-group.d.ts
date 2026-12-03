import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>): React.JSX.Element;
export interface RadioGroupItemProps extends React.ComponentProps<typeof RadioGroupPrimitive.Item> {
    /** Optional visible label next to the radio. */
    label?: React.ReactNode;
}
/** One option of a `RadioGroup` (Figma: `Checked` → selected, `State=Disabled` → `disabled`). */
declare function RadioGroupItem({ className, label, id, ...props }: RadioGroupItemProps): React.JSX.Element;
export { RadioGroup, RadioGroupItem };
