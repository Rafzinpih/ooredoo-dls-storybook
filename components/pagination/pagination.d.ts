import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface PaginationItemProps extends React.ComponentProps<"button"> {
    /** This is the page being shown (Figma Framed Number `State=Active`). */
    current?: boolean;
}
/** One page number (Figma: "Link / Framed Number"). */
declare function PaginationItem({ current, className, type, ...props }: PaginationItemProps): React.JSX.Element;
export interface PaginationProps extends Omit<React.ComponentProps<"nav">, "onChange"> {
    /** Current page, starting at 1. */
    page: number;
    /** Total number of pages. */
    total: number;
    /** Called with the new page number. */
    onPageChange: (page: number) => void;
    /**
     * Up to this many pages, every number is shown. Above it, the compact
     * "current / total" form with first/last buttons is used (Figma `>10=True`). @default 5
     */
    maxNumbers?: number;
    /** Screen-reader labels (translate for Arabic). */
    labels?: {
        first?: string;
        previous?: string;
        next?: string;
        last?: string;
        page?: (n: number) => string;
    };
}
/**
 * Moves through pages of a long list. Renders a `<nav aria-label="Pagination">`.
 * Arrows flip automatically in Arabic.
 */
declare function Pagination({ page, total, onPageChange, maxNumbers, labels, className, "aria-label": ariaLabel, ...props }: PaginationProps): React.JSX.Element;
export { Pagination, PaginationItem };
