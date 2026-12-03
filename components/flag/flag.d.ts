import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const flagVariants: (props?: ({
    variant?: "neutral" | "informative" | "warning" | "promo" | "danger" | "success" | null | undefined;
    alignment?: "bottom" | "top" | "middle" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export type FlagVariant = "promo" | "informative" | "warning" | "danger" | "success" | "neutral";
export interface FlagProps extends React.ComponentProps<"span"> {
    /** Colour/meaning (Figma: `Type`). @default "promo" */
    variant?: FlagVariant;
    /** Edge it's attached to (Figma: `Alignment`). @default "middle" */
    alignment?: "top" | "middle" | "bottom";
    /** The flag text (Figma: the "Hint" text layer). Keep it to one or two words. */
    children?: React.ReactNode;
}
/**
 * A short coloured tab on a card or image: promos, "New", stock status.
 * For a status pill inside content use `Label`; for a full message use `InlineMessage`.
 */
declare function Flag({ className, variant, alignment, ...props }: FlagProps): React.JSX.Element;
export { Flag, flagVariants };
