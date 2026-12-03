import { ToasterProps as SonnerToasterProps } from 'sonner';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
declare const toastVariants: (props?: ({
    status?: "neutral" | "negative" | "positive" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export type ToastStatus = "neutral" | "negative" | "positive";
export interface ToastProps extends Omit<React.ComponentProps<"div">, "title"> {
    /** Colour/meaning (Figma: `Status`). @default "neutral" */
    status?: ToastStatus;
    /** Short uppercase heading (Figma: `Show Title` + the "Label" text layer). Leave out to hide it. */
    title?: React.ReactNode;
    /** The message (Figma: `Show Body` + the "Body" text layer). Leave out to hide it. */
    children?: React.ReactNode;
    /** Shows a close (X) button (Figma: `Dismissible`; Arabic set spells it `Dismissable`). */
    dismissible?: boolean;
    /** Called when the close button is pressed. `toast()` wires this up for you. */
    onDismiss?: () => void;
    /** Screen-reader name of the close button. @default "Dismiss" */
    dismissLabel?: string;
}
/**
 * The toast box itself. Most apps don't render this directly: put one `<Toaster />` at the
 * app root and call `toast({ status, title, body })`. Use `<Toast>` for static previews.
 */
declare function Toast({ className, status, title, children, dismissible, onDismiss, dismissLabel, ...props }: ToastProps): React.JSX.Element;
export interface ToastOptions {
    /** Colour/meaning (Figma: `Status`). @default "neutral" */
    status?: ToastStatus;
    /** Short uppercase heading (Figma "Label" text). */
    title?: React.ReactNode;
    /** The message (Figma "Body" text). */
    body?: React.ReactNode;
    /** Shows a close (X) button (Figma: `Dismissible`). @default false */
    dismissible?: boolean;
    /** How long it stays, in ms. `Infinity` keeps it until dismissed. @default 4000 */
    duration?: number;
    /** Give an id to update or dismiss this toast later. */
    id?: string | number;
}
/**
 * Show a toast. Needs one `<Toaster />` somewhere in the app.
 * @example toast({ status: "positive", title: "Payment received", body: "Your bill is paid." })
 * @returns the toast id (pass it to `toast.dismiss(id)`).
 */
declare function toast({ status, title, body, dismissible, duration, id }: ToastOptions): string | number;
declare namespace toast {
    var dismiss: (id?: string | number) => string | number;
}
export type ToasterProps = Omit<SonnerToasterProps, "toastOptions" | "richColors" | "theme" | "invert">;
/**
 * Where toasts appear. Render it once at the app root. Reads text direction from `<html dir>`,
 * so Arabic toasts stack correctly.
 */
declare function Toaster({ position, style, ...props }: ToasterProps): React.JSX.Element;
export { Toast, Toaster, toast, toastVariants };
