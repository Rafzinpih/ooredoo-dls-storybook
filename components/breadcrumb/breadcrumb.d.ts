import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
/** Wrapper: a `<nav aria-label="Breadcrumb">`. */
declare function Breadcrumb({ "aria-label": ariaLabel, ...props }: React.ComponentProps<"nav">): React.JSX.Element;
/** The ordered list holding items and separators. */
declare function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">): React.JSX.Element;
/** One crumb (Figma "Crumb"). */
declare function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
export interface BreadcrumbLinkProps extends React.ComponentProps<"a"> {
    /** Render your router's link instead of `<a>`. */
    asChild?: boolean;
    /** Not clickable (Figma: `State=Disabled`). */
    disabled?: boolean;
}
/** A link to a previous page (Figma: Crumb `State=Resting`). */
declare function BreadcrumbLink({ asChild, className, disabled, ...props }: BreadcrumbLinkProps): React.JSX.Element;
export interface BreadcrumbHomeProps extends BreadcrumbLinkProps {
    /** Accessible name for the house icon. @default "Home" */
    label?: string;
}
/** The first crumb, shown as a house icon (Figma: Crumb `Home=True`). */
declare function BreadcrumbHome({ label, className, children, ...props }: BreadcrumbHomeProps): React.JSX.Element;
/** The current page: not a link, highlighted in blue (Figma: Crumb `State=Active`, `Show Links=Current`). */
declare function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
/** The caret between crumbs. Points the other way in Arabic. */
declare function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
/** "…" for hidden middle crumbs (Figma: Crumb `Truncated=True`). Wrap in a `<BreadcrumbLink>` or a menu trigger to make it clickable. */
declare function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbHome, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, };
