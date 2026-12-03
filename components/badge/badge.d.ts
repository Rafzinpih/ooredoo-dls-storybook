import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface BadgeProps extends React.ComponentProps<"span"> {
    /** The count (Figma: the number text; `Show Number=False` → leave empty for a plain dot). Keep it short (1–2 characters, e.g. 9+). */
    children?: React.ReactNode;
}
/**
 * Small counter, e.g. items in a cart or unread messages. Put it on a Button with `badge={<Badge>2</Badge>}`.
 * Give screen readers context with `aria-label` (e.g. `aria-label="2 items in cart"`).
 */
declare function Badge({ className, children, ...props }: BadgeProps): React.JSX.Element;
export { Badge };
