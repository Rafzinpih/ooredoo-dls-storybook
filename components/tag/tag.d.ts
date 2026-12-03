import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const tagVariants: (props?: ({
    variant?: "limited-offer" | "bonus-offer" | "for-you" | "make-your-own-plan" | "current-plan" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface TagProps extends React.ComponentProps<"span"> {
    /**
     * Figma `Type`: `limited-offer` (green), `bonus-offer` (red), `for-you` (blue gradient),
     * `make-your-own-plan` (yellow), `current-plan` (blue). @default "limited-offer"
     */
    variant?: "limited-offer" | "bonus-offer" | "for-you" | "make-your-own-plan" | "current-plan";
    /** The tag text, e.g. "Limited offer". Figma's text isn't a property, so pass it (translated) yourself. */
    children: React.ReactNode;
}
/** Marketing tag placed on top of an offer or plan card ("Limited offer", "Current plan"…). Not for statuses: use `Label`. */
declare function Tag({ className, variant, ...props }: TagProps): React.JSX.Element;
export { Tag, tagVariants };
