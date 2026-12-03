import { InputProps } from '../../components/input';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface PhoneInputProps extends Omit<InputProps, "type" | "inputMode"> {
    /** Dialling code shown in the box. @default "974" */
    countryCode?: string;
    /** Flag in the box. @default "🇶🇦" */
    flag?: React.ReactNode;
}
declare function PhoneInput({ countryCode, flag, wrapperClassName, label, ...props }: PhoneInputProps): React.JSX.Element;
export { PhoneInput };
