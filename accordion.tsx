@import "tailwindcss";
@import "tw-animate-css";
@plugin "@tailwindcss/typography";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));

  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-card-border: hsl(var(--card-border));

  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-popover-border: hsl(var(--popover-border));

  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-primary-border: var(--primary-border);

  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-secondary-border: var(--secondary-border);

  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-muted-border: var(--muted-border);

  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-accent-border: var(--accent-border);

  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-destructive-border: var(--destructive-border);

  --font-sans: var(--app-font-sans);
  --font-serif: var(--app-font-serif);
  --font-mono: var(--app-font-mono);

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

/* LIGHT MODE */
:root {
  --button-outline: rgba(0,0,0, .10);
  --badge-outline: rgba(0,0,0, .05);

  --opaque-button-border-intensity: -8;

  --elevate-1: rgba(0,0,0, .03);
  --elevate-2: rgba(0,0,0, .08);

  --background: 40 33% 96%;
  --foreground: 160 50% 15%;

  --border: 150 20% 85%;

  --card: 40 33% 98%;
  --card-foreground: 160 50% 15%;
  --card-border: 150 20% 85%;

  --sidebar: 40 33% 94%;
  --sidebar-foreground: 160 50% 15%;
  --sidebar-border: 150 20% 85%;
  --sidebar-primary: 25 85% 55%;
  --sidebar-primary-foreground: 40 33% 98%;
  --sidebar-accent: 150 20% 85%;
  --sidebar-accent-foreground: 160 50% 15%;

  --popover: 40 33% 98%;
  --popover-foreground: 160 50% 15%;
  --popover-border: 150 20% 85%;

  --primary: 25 85% 55%;
  --primary-foreground: 40 33% 98%;

  --secondary: 150 20% 85%;
  --secondary-foreground: 160 50% 15%;

  --muted: 150 15% 90%;
  --muted-foreground: 160 30% 40%;

  --accent: 150 20% 85%;
  --accent-foreground: 160 50% 15%;

  --destructive: 0 84% 60%;
  --destructive-foreground: 40 33% 98%;

  --input: 150 20% 80%;
  --ring: 25 85% 55%;
  
  --chart-1: 25 85% 55%;
  --chart-2: 160 50% 15%;
  --chart-3: 150 20% 50%;
  --chart-4: 40 50% 70%;
  --chart-5: 20 60% 40%;

  --app-font-sans: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --app-font-serif: Georgia, serif;
  --app-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  
  --radius: 0.75rem;
  
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

.dark {
  --button-outline: rgba(255,255,255, .10);
  --badge-outline: rgba(255,255,255, .05);

  --opaque-button-border-intensity: 9;

  --elevate-1: rgba(255,255,255, .04);
  --elevate-2: rgba(255,255,255, .09);

  --background: 160 50% 12%;
  --foreground: 40 33% 90%;

  --border: 150 30% 20%;

  --card: 160 50% 14%;
  --card-foreground: 40 33% 90%;
  --card-border: 150 30% 20%;

  --sidebar: 160 50% 10%;
  --sidebar-foreground: 40 33% 90%;
  --sidebar-border: 150 30% 20%;
  --sidebar-primary: 25 85% 55%;
  --sidebar-primary-foreground: 160 50% 12%;
  --sidebar-accent: 150 30% 20%;
  --sidebar-accent-foreground: 40 33% 90%;

  --popover: 160 50% 14%;
  --popover-foreground: 40 33% 90%;
  --popover-border: 150 30% 20%;

  --primary: 25 85% 55%;
  --primary-foreground: 160 50% 12%;

  --secondary: 150 30% 20%;
  --secondary-foreground: 40 33% 90%;

  --muted: 150 30% 18%;
  --muted-foreground: 150 20% 70%;

  --accent: 150 30% 20%;
  --accent-foreground: 40 33% 90%;

  --destructive: 0 62% 30%;
  --destructive-foreground: 40 33% 90%;

  --input: 150 30% 25%;
  --ring: 25 85% 55%;
  
  --chart-1: 25 85% 55%;
  --chart-2: 40 33% 90%;
  --chart-3: 150 20% 60%;
  --chart-4: 40 50% 30%;
  --chart-5: 20 60% 60%;
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary;
    scroll-behavior: smooth;
  }
}

.reveal-up {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-up.is-revealed {
  opacity: 1;
  transform: translateY(0);
}
