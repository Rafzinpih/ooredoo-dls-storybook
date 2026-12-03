import { AuthScreenProps } from '../auth/auth-screen';
import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
/** Props every screen shares: the shell callbacks + server state. */
type ShellProps = Pick<AuthScreenProps, "onClose" | "onBack" | "onQuickAccess" | "languageLabel" | "onLanguageChange" | "labels" | "className" | "aside" | "asideTone" | "tagline" | "siteFooter"> & {
    /** Server error to show above the fields (e.g. "Wrong username or password"). */
    error?: React.ReactNode;
    /** Shows the spinner on the main button and blocks double submits. */
    loading?: boolean;
};
export interface LoginLandingProps extends Omit<ShellProps, "error" | "loading" | "onBack" | "asideTone" | "tagline"> {
    onLogin?: () => void;
    onSignUp?: () => void;
    onBusinessSignUp?: () => void;
    onRechargeOrPay?: () => void;
    copy?: Partial<{
        haveAccount: string;
        login: string;
        createAccount: string;
        signUp: string;
        businessSignUp: string;
        rechargeOrPay: string;
    }>;
}
/** Entry screen: "I have an account → Log in" / "I want to create an account → Sign up". Figma: [Mobile] Landing page. */
export declare function LoginLanding({ onLogin, onSignUp, onBusinessSignUp, onRechargeOrPay, onQuickAccess, languageLabel, onLanguageChange, labels, className, copy, aside, siteFooter, }: LoginLandingProps): React.JSX.Element;
export interface LoginWithPasswordValues {
    username: string;
    password: string;
    remember: boolean;
}
export interface LoginWithPasswordProps extends ShellProps {
    onSubmit?: (values: LoginWithPasswordValues) => void;
    onForgotPassword?: () => void;
    defaultValues?: Partial<LoginWithPasswordValues>;
    copy?: Partial<{
        title: React.ReactNode;
        description: React.ReactNode;
        username: string;
        password: string;
        forgot: string;
        remember: string;
        submit: string;
    }>;
}
/** Figma: [Mobile] Login with email/username and password. */
export declare function LoginWithPassword({ onSubmit, onForgotPassword, defaultValues, error, loading, copy, ...shell }: LoginWithPasswordProps): React.JSX.Element;
export interface ForgotPasswordValues {
    username: string;
    qid: string;
}
export interface ForgotPasswordProps extends ShellProps {
    onSubmit?: (values: ForgotPasswordValues) => void;
    copy?: Partial<{
        header: string;
        title: React.ReactNode;
        description: React.ReactNode;
        username: string;
        qid: string;
        submit: string;
    }>;
}
/** Figma: [Mobile] Forgot password (flow header). */
export declare function ForgotPassword({ onSubmit, error, loading, copy, ...shell }: ForgotPasswordProps): React.JSX.Element;
export interface CheckEmailProps {
    /** Masked address, e.g. "ah****@gmail.com". */
    email: React.ReactNode;
    illustration?: React.ReactNode;
    onDone?: () => void;
    onResend?: () => void;
    onClose?: () => void;
    copy?: Partial<{
        title: string;
        before: string;
        after: string;
        resend: string;
        done: string;
    }>;
}
/** Figma: "Check your email!" (Full width). */
export declare function CheckEmail({ email, illustration, onDone, onResend, onClose, copy }: CheckEmailProps): React.JSX.Element;
export interface ResetPasswordProps extends ShellProps {
    /** Masked account shown in the text, e.g. "ah*****@gmail.com". */
    account?: React.ReactNode;
    onSubmit?: (password: string) => void;
    copy?: Partial<{
        title: React.ReactNode;
        almost: string;
        setFor: string;
        remember: string;
        password: string;
        submit: string;
    }>;
}
/** Figma: [Mobile] Reset password — new password + live rules; Confirm unlocks when all rules pass. */
export declare function ResetPassword({ account, onSubmit, error, loading, copy, ...shell }: ResetPasswordProps): React.JSX.Element;
export interface PasswordChangedProps {
    name?: string;
    illustration?: React.ReactNode;
    onLogin?: () => void;
    onClose?: () => void;
    copy?: Partial<{
        title: string;
        greeting: string;
        body: string;
        login: string;
    }>;
}
/** Figma: "Password changed" (Full width). */
export declare function PasswordChanged({ name, illustration, onLogin, onClose, copy }: PasswordChangedProps): React.JSX.Element;
export interface LoginWithMobileProps extends ShellProps {
    onSubmit?: (values: {
        mobile: string;
        staySignedIn: boolean;
    }) => void;
    onUsePassword?: () => void;
    copy?: Partial<{
        title: React.ReactNode;
        intro: React.ReactNode;
        noMobile: string;
        usePassword: string;
        mobile: string;
        staySignedIn: string;
        submit: string;
    }>;
}
/** Qatar mobile numbers: 8 digits starting with 3, 5, 6 or 7 (as stated in Figma). */
export declare const isQatarMobile: (n: string) => boolean;
/** Figma: Login with mobile number (OoS) — step 1. */
export declare function LoginWithMobile({ onSubmit, onUsePassword, error, loading, copy, ...shell }: LoginWithMobileProps): React.JSX.Element;
export interface VerifyCodeProps extends ShellProps {
    /** Masked number, e.g. "****921". */
    maskedMobile: React.ReactNode;
    length?: number;
    resendSeconds?: number;
    onSubmit?: (code: string) => void;
    onResend?: () => void;
    copy?: Partial<{
        header: string;
        title: string;
        confirm: string;
        sentTo: string;
        resend: string;
    }>;
}
/** Figma: "Enter the 4-digit code" — submits automatically when all digits are filled. */
export declare function VerifyCode({ maskedMobile, length, resendSeconds, onSubmit, onResend, error, loading, copy, ...shell }: VerifyCodeProps): React.JSX.Element;
export interface QatarIdProps extends ShellProps {
    /** Service number the QID must match, e.g. "59929772". */
    serviceNumber: React.ReactNode;
    onSubmit?: (qid: string) => void;
    copy?: Partial<{
        header: string;
        title: string;
        before: string;
        after: string;
        qid: string;
        submit: string;
    }>;
}
/** Qatar ID numbers are 11 digits. */
export declare const isQatarId: (n: string) => boolean;
/** Figma: Qatar ID — confirm the QID registered to a service number. */
export declare function QatarId({ serviceNumber, onSubmit, error, loading, copy, ...shell }: QatarIdProps): React.JSX.Element;
export {};
