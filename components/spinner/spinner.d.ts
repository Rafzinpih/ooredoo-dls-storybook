import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface SpinnerProps extends React.ComponentProps<"span"> {
    /** Text for screen readers. Set to "" when a parent already announces loading (e.g. Button). @default "Loading" */
    label?: string;
}
declare function Spinner({ className, label, ...props }: SpinnerProps): React.JSX.Element;
export { Spinner };
