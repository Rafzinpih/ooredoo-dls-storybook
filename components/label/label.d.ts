import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const labelVariants: (props?: ({
    status?: "neutral" | "negative" | "positive" | "informative" | "warning" | null | undefined;
    fill?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface LabelProps extends React.ComponentProps<"span"> {
    /** Figma `Status`. @default "neutral" */
    status?: "neutral" | "negative" | "positive" | "informative" | "warning";
    /** Figma `Fill`: tinted background. `false` = text and icon only. @default true */
    fill?: boolean;
    /** Figma `Show Leading Icon` (Arabic set: `Show Icon`): the status icon before the text. @default true */
    showLeadingIcon?: boolean;
    /** Icon after the text (Figma: `Show Trailing Icon`; Figma's default is a filled CheckCircle). */
    trailingIcon?: React.ReactNode;
    /** A link after the text (Figma: `Show Link`), e.g. `<Link variant="inline" href="…">Renew</Link>`. */
    link?: React.ReactNode;
    /** The status text (Figma: the label text; `Show Text=False` → leave empty for an icon-only chip, and add `aria-label`). */
    children?: React.ReactNode;
}
/**
 * Status chip that tells the state of something: neutral, positive (e.g. "Active"),
 * negative ("Expired"), warning ("Expiring soon"), informative ("New").
 * Not interactive. Not a form label. For marketing tags on cards, use `Tag`.
 */
declare function Label({ className, status, fill, showLeadingIcon, trailingIcon, link, children, ...props }: LabelProps): React.JSX.Element;
export { Label, labelVariants };
