import { Accordion as AccordionPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
/** Root. `type="single"` (one open at a time, Figma "single-expand") or `type="multiple"`. */
declare function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>): React.JSX.Element;
/** One expandable section. Its background turns to the card colour while open. */
declare function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>): React.JSX.Element;
export interface AccordionTriggerProps extends React.ComponentProps<typeof AccordionPrimitive.Trigger> {
    /** Value shown on the end side of the header (Figma: `Show Amount`). Turns blue while open. */
    amount?: React.ReactNode;
    /** Larger, darker title (Figma: `Large Title`). Default is the small grey title (`Small Title`). */
    largeTitle?: boolean;
}
/** The clickable header row. `children` is the title (Figma: `Show Title`). */
declare function AccordionTrigger({ className, children, amount, largeTitle, ...props }: AccordionTriggerProps): React.JSX.Element;
/** The panel that opens: a light-blue block holding rows. Animates open and closed. */
declare function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>): React.JSX.Element;
export interface AccordionRowProps extends Omit<React.ComponentProps<"div">, "children"> {
    /** Text on the start side (Figma: legend, `Lg1`). */
    label: React.ReactNode;
    /** Value on the end side (Figma: `Overflow / Value`, e.g. "QR 00.00"). */
    value?: React.ReactNode;
}
/** One "legend … value" line inside an open accordion (Figma: the `Row 01…10` lines, built from "Cataloguer / Chain"). */
declare function AccordionRow({ label, value, className, ...props }: AccordionRowProps): React.JSX.Element;
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent, AccordionRow };
