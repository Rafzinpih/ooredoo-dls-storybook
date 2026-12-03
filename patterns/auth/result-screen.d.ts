import { AuthLayoutProps } from './auth-layout';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface ResultScreenProps extends Omit<React.ComponentProps<"section">, "title">, Pick<AuthLayoutProps, "asideTone" | "siteFooter" | "onQuickAccess" | "languageLabel" | "onLanguageChange"> {
    /** Illustration for the top panel (Figma uses 3D artwork — pass an <img> or SVG). */
    illustration?: React.ReactNode;
    title: React.ReactNode;
    /** Centred text; use <strong> for bold words (e.g. the masked e-mail). */
    description?: React.ReactNode;
    /** Main action, e.g. <Button className="w-full">Ok, got it</Button>. */
    action?: React.ReactNode;
    /** Optional secondary link under the text, e.g. "Resend link". */
    secondaryAction?: React.ReactNode;
    onClose?: () => void;
    closeLabel?: string;
}
declare function ResultScreen({ illustration, title, description, action, secondaryAction, onClose, closeLabel, asideTone, siteFooter, onQuickAccess, languageLabel, onLanguageChange, className, ...props }: ResultScreenProps): React.JSX.Element;
export { ResultScreen };
