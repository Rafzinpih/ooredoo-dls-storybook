import * as React from '../../../../../../../../../../Users/rafzinpihorizons/Desktop/Project/Dev/Code/ODS/node_modules/react';
export interface PasswordRule {
    id: string;
    label: React.ReactNode;
    test: (password: string) => boolean;
}
/** Ooredoo password policy as written in Figma. */
export declare const DEFAULT_PASSWORD_RULES: PasswordRule[];
/** True when every rule passes. */
export declare const passwordMeetsRules: (password: string, rules?: PasswordRule[]) => boolean;
export interface PasswordRulesProps extends React.ComponentProps<"ul"> {
    password: string;
    rules?: PasswordRule[];
}
declare function PasswordRules({ password, rules, className, ...props }: PasswordRulesProps): React.JSX.Element;
export { PasswordRules };
