import { Progress as ProgressPrimitive } from 'radix-ui';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface ProgressBarProps extends Omit<React.ComponentProps<typeof ProgressPrimitive.Root>, "value" | "max"> {
    /** Linear bar or step dots (Figma: `Type`). @default "linear" */
    variant?: "linear" | "stepper";
    /** Linear: percent 0–100. Stepper: current step (1…steps). Replaces Figma's "Show N%" layers. */
    value: number;
    /** Stepper only: number of steps (Figma: `# Steps` 2–5; any number works). @default 3 */
    steps?: number;
    /** Stepper only: the word before the number (Figma: `Show Step Label` + "Step" text). Pass "" to hide. @default "Step" */
    stepLabel?: string;
    /** Stepper only: show "Step N" / the counts (Figma: `Show Step Count`). @default true */
    showStepCount?: boolean;
}
/**
 * Shows how far along something is. Use **linear** for a percentage (upload, data used),
 * **stepper** for a multi-step flow (checkout step 2 of 4). For "busy, unknown time" use `Spinner`.
 * Give it an `aria-label` (e.g. "Checkout progress").
 */
declare function ProgressBar({ className, variant, value, steps, stepLabel, showStepCount, ...props }: ProgressBarProps): React.JSX.Element;
export { ProgressBar };
