import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const linkVariants: (props?: ({
    variant?: "inline" | "floating" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface LinkProps extends React.ComponentProps<"a"> {
    /** Figma `Type`: `floating` = stand-alone link, `inline` = inside running text. @default "floating" */
    variant?: "floating" | "inline";
    /** Icon before the text (Figma: `Show Icons` + `Show Leading Icon`). Figma's default is `<Plus />`. */
    leadingIcon?: React.ReactNode;
    /** Icon after the text (Figma: `Show Icons` + `Show Trailing Icon`). Figma's default is `<CaretRight className="rtl:-scale-x-100" />`. */
    trailingIcon?: React.ReactNode;
    /** Figma `State=Disabled`. Removes the href and blocks clicks/keyboard. */
    disabled?: boolean;
    /** Render your router's link component (e.g. `<NextLink>`) with Link styling. Icons aren't added in this mode. */
    asChild?: boolean;
}
/**
 * Ooredoo text link. Use it to **navigate** (to a page, section or file).
 * For actions that don't navigate, use `Button variant="tertiary"`.
 */
declare function Link({ className, variant, leadingIcon, trailingIcon, disabled, asChild, href, children, onClick, ...props }: LinkProps): React.JSX.Element;
export { Link, linkVariants };
