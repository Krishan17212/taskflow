// Makes Clerk's sign in / sign up cards match the soft ui
export const clerkAppearance = {
  variables: {
    colorPrimary: "var(--primary)",
    colorPrimaryForeground: "var(--primary-foreground)",
    colorBackground: "var(--background)",
    colorForeground: "var(--foreground)",
    colorMuted: "var(--muted)",
    colorMutedForeground: "var(--muted-foreground)",
    colorInput: "var(--background)",
    colorInputForeground: "var(--foreground)",
    colorBorder: "var(--border)",
    colorDanger: "var(--destructive)",
    borderRadius: "0.875rem",
    fontFamily: "var(--font-sans)",
  },
  elements: {
    rootBox: "w-full max-w-[400px]",
    cardBox: "w-full rounded-[28px] border-0 bg-background neu-lg!",
    card: "bg-transparent! shadow-none! border-0!",
    headerTitle: "text-xl font-extrabold",
    footer: "bg-none! bg-transparent!",
    socialButtonsBlockButton: "border-0 neu-sm hover:text-primary",
    formFieldInput: "border-0 shadow-none neu-inset",
    formButtonPrimary: "neu-sm",
    dividerLine: "bg-border",
  },
};
