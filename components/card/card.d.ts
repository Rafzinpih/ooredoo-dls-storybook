import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const cardVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | null | undefined;
    size?: "large" | "medium" | null | undefined;
    media?: "image" | "other" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface CardProps extends Omit<React.ComponentProps<"a">, "title"> {
    /** Figma: `Orientation`. @default "vertical" */
    orientation?: "vertical" | "horizontal";
    /** Figma: `Size`. @default "large" */
    size?: "large" | "medium";
    /** Icon graphic (Figma `Version=Icon` + `Show Icon`). A 48 px Phosphor icon. */
    icon?: React.ReactNode;
    /** Avatar graphic with an optional link under it (Figma `Version=Avatar` + `Show Avatar`). */
    avatar?: React.ReactNode;
    /** Full-bleed image (Figma `Version=Image` + `Show Image`). Pass an `<img>`. */
    image?: React.ReactNode;
    /** Small line above the title (Figma: `Show Legend`). */
    subtitle?: React.ReactNode;
    /** The card title (Figma: `Show Title`). */
    title?: React.ReactNode;
    /** Show the red arrow at the end (Figma: `Show Arrow`). @default true */
    showArrow?: boolean;
    /** Not clickable, 60 % opacity (Figma: `State=Disabled`). */
    disabled?: boolean;
    /** Render your router link instead of `<a>`. Its children are replaced by the card layout. */
    asChild?: boolean;
}
/**
 * A card that links to another page. Use it for entry points like "My plan", "Bills", "Roaming".
 * Don't use it for content that isn't a link — use a plain container instead.
 */
declare function Card({ orientation, size, icon, avatar, image, subtitle, title, showArrow, disabled, asChild, className, children, ...props }: CardProps): React.JSX.Element;
export { Card, cardVariants };
