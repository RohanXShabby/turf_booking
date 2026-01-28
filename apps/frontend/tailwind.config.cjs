/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Update this to include the paths to all of your component files.
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                background: "var(--color-background)",
                foreground: "var(--color-foreground)",
                accent: "var(--color-accent)",
                "muted-foreground": "var(--color-muted-foreground)",
                "card-bg": "var(--color-card-bg)",
                "card-border": "var(--color-card-border)",
                link: "var(--color-link)",
                success: "var(--color-success)",
                warning: "var(--color-warning)",
                error: "var(--color-error)",
                info: "var(--color-info)",
                primary: {
                    DEFAULT: "var(--color-accent)",
                    foreground: "var(--color-background)",
                }
            },
        },
    },
    plugins: [],
}
