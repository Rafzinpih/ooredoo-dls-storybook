import { VariantProps } from 'class-variance-authority';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const buttonVariants: (props?: ({
    variant?: "primary" | "secondary" | "tertiary" | null | undefined;
    size?: "small" | "large" | "medium" | null | undefined;
    iconOnly?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface ButtonProps extends Omit<React.ComponentProps<"button">, "children">, Omit<VariantProps<typeof buttonVariants>, "iconOnly"> {
    /** Button text (Figma: `Label`). For icon-only buttons, use `icon` + `aria-label` instead. */
    children?: React.ReactNode;
    /** Visual style (Figma: `Type`). @default "primary" */
    variant?: "primary" | "secondary" | "tertiary";
    /** Size (Figma: `Size`). @default "large" */
    size?: "large" | "medium" | "small";
    /** Square icon-only button (Figma: `Icon only=True`). Needs `icon` and an `aria-label`. */
    iconOnly?: boolean;
    /** The icon of an icon-only button (Figma: `Icon`). A Phosphor icon, e.g. `<ArrowRight />`. */
    icon?: React.ReactNode;
    /** Icon before the label (Figma: `Show Leading Icon` + `Leading Icon`). Mirrors automatically in RTL only if you add `className="rtl:-scale-x-100"` to directional icons. */
    leadingIcon?: React.ReactNode;
    /** Icon after the label (Figma: `Show Trailing Icon` + `Trailing Icon`). */
    trailingIcon?: React.ReactNode;
    /** Small counter in the top corner (Figma: `Show Badge` + `Badge`). Pass a number/short text or a `<Badge>`. */
    badge?: React.ReactNode;
    /** Shows a spinner and blocks clicks (Figma: `State=Loading`). The label stays (hidden) so the width doesn't jump. */
    loading?: boolean;
    /** Render your own element (e.g. a router `<a>`) with button styling. Icons, badge and loading aren't added in this mode. */
    asChild?: boolean;
}
/**
 * Ooredoo button for actions. Use **primary** for the one main action on a screen,
 * **secondary** for other actions next to it, **tertiary** for low-emphasis actions.
 * For navigation to another page, prefer a Link (or `asChild` with an `<a>`).
 */
declare function Button({ className, variant, size, iconOnly, icon, leadingIcon, trailingIcon, badge, loading, disabled, asChild, children, onClick, type, ...props }: ButtonProps): React.JSX.Element;
export { Button, buttonVariants };
