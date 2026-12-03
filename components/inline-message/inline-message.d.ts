import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const inlineMessageVariants: (props?: ({
    status?: "neutral" | "negative" | "positive" | "informative" | "warning" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export type InlineMessageStatus = "neutral" | "informative" | "warning" | "positive" | "negative";
export interface InlineMessageProps extends Omit<React.ComponentProps<"div">, "title"> {
    /** Colour/meaning (Figma: `Status`). @default "neutral" */
    status?: InlineMessageStatus;
    /** Short uppercase heading (Figma: `Show Title` + "Label" text). Leave out to hide it. */
    title?: React.ReactNode;
    /** The message (Figma: `Show Body` + "Body" text). */
    children?: React.ReactNode;
    /** A link after the message (Figma: `Show Link` + the Link instance), e.g. `<Link href="…">Details</Link>`. */
    link?: React.ReactNode;
}
/**
 * A message that stays on the page, next to the content it's about: an explanation, a warning
 * or the result of an action. For short-lived feedback use `toast()`; for a small tag on a card
 * use `Flag`.
 */
declare function InlineMessage({ className, status, title, children, link, ...props }: InlineMessageProps): React.JSX.Element;
export { InlineMessage, inlineMessageVariants };
