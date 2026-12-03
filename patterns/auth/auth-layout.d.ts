import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export type AuthAsideTone = "blue" | "pink" | "turquoise" | "sky";
export interface AuthLayoutProps {
    /** Illustration for the desktop side panel (Figma 3D artwork — pass an <img>/SVG). */
    aside?: React.ReactNode;
    /** Colour of the side panel. @default "blue" */
    asideTone?: AuthAsideTone;
    /** Big uppercase line at the bottom of the panel (Login landing). */
    tagline?: React.ReactNode;
    onQuickAccess?: () => void;
    languageLabel?: React.ReactNode;
    onLanguageChange?: () => void;
    /** Replace the dark site footer, or `false` to hide it. */
    siteFooter?: React.ReactNode | false;
    quickAccessLabel?: string;
    children: React.ReactNode;
    className?: string;
}
declare function AuthLayout({ aside, asideTone, tagline, onQuickAccess, languageLabel, onLanguageChange, siteFooter, quickAccessLabel, children, className, }: AuthLayoutProps): React.JSX.Element;
export interface AuthFooterProps {
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: React.ReactNode;
    followLabel?: string;
    social?: {
        label: string;
        href: string;
        icon: React.ReactNode;
    }[];
}
declare function AuthFooter({ links, copyright, followLabel, social, }: AuthFooterProps): React.JSX.Element;
export { AuthLayout, AuthFooter };
