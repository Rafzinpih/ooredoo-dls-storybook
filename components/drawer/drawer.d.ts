import { Dialog as DialogPrimitive } from 'radix-ui';
import { Drawer as DrawerPrimitive } from 'vaul';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
/** Root of a static panel (Figma `Behaviour=Static`). Controls open state. */
declare function Sheet(props: React.ComponentProps<typeof DialogPrimitive.Root>): React.JSX.Element;
/** The element that opens the sheet (use `asChild` with a Button). */
declare function SheetTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>): React.JSX.Element;
/** Any element that closes the sheet (use `asChild` with a Button). */
declare function SheetClose(props: React.ComponentProps<typeof DialogPrimitive.Close>): React.JSX.Element;
export interface SheetContentProps extends React.ComponentProps<typeof DialogPrimitive.Content> {
    /** Where the panel comes from (Figma: `Slide from`). `modal` = centred pop-up, `full` = full screen. @default "right" */
    side?: "right" | "left" | "bottom" | "top" | "modal" | "full";
    /** Show the ✕ close button (Figma: `Close`, Arabic `Show Icon`). @default true */
    close?: boolean;
    /** Accessible name of the close button. @default "Close" */
    closeLabel?: string;
}
/** The panel itself, with overlay and close button. Put a <SheetTitle> inside (required for screen readers). */
declare function SheetContent({ side, close, closeLabel, className, children, ...props }: SheetContentProps): React.JSX.Element;
/** Title + description area at the top. */
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** Buttons area at the bottom. */
declare function SheetFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** Title of the sheet (announced when it opens). */
declare function SheetTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>): React.JSX.Element;
/** Extra explanation under the title. */
declare function SheetDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>): React.JSX.Element;
/** Root of a draggable bottom sheet (Figma `Behaviour=Bottom sheet`). Swipe down or tap outside to close. */
declare function Drawer(props: React.ComponentProps<typeof DrawerPrimitive.Root>): React.JSX.Element;
/** The element that opens the drawer. */
declare function DrawerTrigger(props: React.ComponentProps<typeof DrawerPrimitive.Trigger>): React.JSX.Element;
/** Any element that closes the drawer. */
declare function DrawerClose(props: React.ComponentProps<typeof DrawerPrimitive.Close>): React.JSX.Element;
export interface DrawerContentProps extends React.ComponentProps<typeof DrawerPrimitive.Content> {
    /** What sits at the top centre (Figma: `Show Handle` → "handle", `Arrow Up` → "arrow"). @default "arrow" */
    grabber?: "arrow" | "handle" | "none";
}
/** The bottom-sheet panel. Put a <DrawerTitle> inside. */
declare function DrawerContent({ grabber, className, children, ...props }: DrawerContentProps): React.JSX.Element;
/** Title of the drawer. */
declare function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Title>): React.JSX.Element;
/** Extra explanation under the title. */
declare function DrawerDescription({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Description>): React.JSX.Element;
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, Drawer, DrawerTrigger, DrawerClose, DrawerContent, DrawerTitle, DrawerDescription, };
