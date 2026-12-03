import { AuthLayoutProps } from './auth-layout';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface AuthScreenProps extends Omit<React.ComponentProps<"form">, "title">, Pick<AuthLayoutProps, "aside" | "asideTone" | "tagline" | "siteFooter"> {
    /** Header style. "page" = Quick access strip; "flow" = back + title + close bar. @default "page" */
    header?: "page" | "flow";
    /** Title in the "flow" header bar (e.g. "Forgot password"). */
    headerTitle?: React.ReactNode;
    /** Big page heading (Figma Heading / Main title). */
    title?: React.ReactNode;
    /** Text under the heading (Figma Paragraph). Use <strong> for the bold words. */
    description?: React.ReactNode;
    /** Fields and content between the description and the bottom action. */
    children?: React.ReactNode;
    /** Bottom area: usually the primary <Button className="w-full">. */
    footer?: React.ReactNode;
    /** Back arrow (flow header only). Hidden when not given. */
    onBack?: () => void;
    /** Close (×). Hidden when not given. */
    onClose?: () => void;
    /** "Quick access" in the page strip. Hidden when not given. */
    onQuickAccess?: () => void;
    /** Language switch in the page strip, e.g. "عربي" / "English". Hidden when not given. */
    languageLabel?: React.ReactNode;
    onLanguageChange?: () => void;
    /** Accessible names / copy (translate for Arabic). */
    labels?: {
        back?: string;
        close?: string;
        quickAccess?: string;
    };
}
/** Frame for authentication screens. Renders a <form>, so pressing Enter submits. */
declare function AuthScreen({ header, headerTitle, title, description, children, footer, onBack, onClose, onQuickAccess, languageLabel, onLanguageChange, labels, aside, asideTone, tagline, siteFooter, className, ...props }: AuthScreenProps): React.JSX.Element;
export { AuthScreen };
