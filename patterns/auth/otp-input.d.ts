import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface OtpInputProps extends Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> {
    /** Number of digits. @default 4 */
    length?: number;
    value?: string;
    defaultValue?: string;
    onChange?: (code: string) => void;
    /** Called once every box is filled. */
    onComplete?: (code: string) => void;
    status?: "error";
    disabled?: boolean;
    /** Accessible name of the group. @default "Verification code" */
    label?: string;
    autoFocus?: boolean;
}
declare function OtpInput({ length, value, defaultValue, onChange, onComplete, status, disabled, label, autoFocus, className, ...props }: OtpInputProps): React.JSX.Element;
export interface ResendCodeProps extends React.ComponentProps<"div"> {
    /** Seconds to wait before the code can be resent. @default 60 */
    seconds?: number;
    onResend?: () => void;
    resendLabel?: React.ReactNode;
}
declare function ResendCode({ seconds, onResend, resendLabel, className, ...props }: ResendCodeProps): React.JSX.Element;
export { OtpInput, ResendCode };
