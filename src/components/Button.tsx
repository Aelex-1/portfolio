import React from "react";

type ButtonVariant =
    | "primary"
    | "secondary"
    | "accent"
    | "destructive"
    | "outline"
    | "ghost";

interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    link?: string;
    newTab?: boolean;
}

const buttonVariants: Record<ButtonVariant, string> = {
    primary:
        "bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity",
    secondary:
        "bg-secondary text-secondary-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity",
    accent:
        "bg-accent text-accent-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity",
    destructive:
        "bg-destructive text-destructive-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity",
    outline:
        "bg-transparent text-foreground border border-border px-4 py-2 rounded-md font-medium hover:bg-muted transition-colors",
    ghost:
        "bg-transparent text-muted-foreground px-4 py-2 rounded-md font-medium hover:text-foreground transition-colors",
};

export const Button = ({
    variant = "primary",
    children,
    className = "",
    link,
    newTab = false
}: ButtonProps) => {
    const classes = `${buttonVariants[variant]} ${className}`;

    if (link) {
        return (
            <a href={link} target={newTab ? "_blank" : "_self"} className={classes}>
                {children}
            </a>
        );
    }

    return (
        <button className={classes} >
            {children}
        </button>
    );
};