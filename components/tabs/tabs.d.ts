import { Tabs as TabsPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
type TabsSize = "large" | "medium";
type TabsVariant = "fill" | "line";
/** Root. Controls which tab is selected (`value` / `defaultValue` / `onValueChange`). */
declare function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>): React.JSX.Element;
export interface TabsListProps extends React.ComponentProps<typeof TabsPrimitive.List> {
    /** Figma: `Size` (Large 52 px / Medium 44 px tall). @default "large" */
    size?: TabsSize;
    /** Figma: `Show Fill` (default, pill background) or `Show Line` (underline). @default "fill" */
    variant?: TabsVariant;
}
/** The row of tabs. Scrolls horizontally when it doesn't fit. */
declare function TabsList({ className, size, variant, ...props }: TabsListProps): React.JSX.Element;
export interface TabsTriggerProps extends React.ComponentProps<typeof TabsPrimitive.Trigger> {
    /** Icon before the label (Figma: `Show Icon` + icon). A Phosphor icon, 16 px. */
    icon?: React.ReactNode;
    /** Small second line / extra text after the label (Figma: `Show Subtitle`). */
    subtitle?: React.ReactNode;
}
/**
 * One tab (Figma: "Tab"). `Selected` and `State=Disabled` come from Radix
 * (the selected `value` and the `disabled` prop). Hover/Active/Focus are browser states.
 */
declare function TabsTrigger({ className, icon, subtitle, children, ...props }: TabsTriggerProps): React.JSX.Element;
/** The panel shown for a tab. */
declare function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>): React.JSX.Element;
export { Tabs, TabsList, TabsTrigger, TabsContent };
