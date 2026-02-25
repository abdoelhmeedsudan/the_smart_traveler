module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Design palette (hex tokens)
        app: {
          light: "#F1F5F9",
          white: "#FFFFFF",
          "slate-600": "#475569",
          "slate-400": "#94A3B8",
          "slate-900": "#0F172A",
          "slate-500": "#64748B",
          "blue-900": "#1E3A8A",
          "white-01": "#FFFFFF01",
          "orange-500": "#F97316",
          "red-500": "#EF4444",
          "green-500": "#22C55E",
          "white-99": "#FFFFFF99",
          "white-33": "#FFFFFF33",
          "blue-600": "#2563EB",
          "blue-100": "#DBEAFE",
          "green-100": "#DCFCE7",
          "slate-200": "#E2E8F0",
          "slate-50": "#F8FAFC",
          "slate-50-80": "#F8FAFC80",
          "orange-50": "#FFF7ED",
          "gray-900": "#111827",
          "green-700": "#15803D",
          "green-600": "#16A34A",
          "blue-700": "#1D4ED8",
          "slate-800": "#1E293B",
          "slate-800-80": "#1E293B80",
          "blue-900-33": "#1E3A8A33",
          "slate-700": "#334155",
          "slate-700-80": "#33415580",
          "blue-500": "#3B82F6",
          "sky-400": "#5FBBFF",
          "sky-200": "#B8D7FF",
          "red-600": "#DC2626",
          "blue-50": "#EFF6FF",
          "green-50": "#F0FDF4",
          "pink-400": "#F467C2",
          "red-100": "#FEE2E2",
          "red-50": "#FEF2F2",
          "white-b2": "#FFFFFFB2",
          "white-66": "#FFFFFF66",
          "white-1a": "#FFFFFF1A",
        },
      },
      backgroundImage: {
        "gradient-app-1":
          "linear-gradient(330.05deg, #4F9CF0 11.94%, #E172D0 99.33%)",
        "gradient-app-2":
          "linear-gradient(359.92deg, #4F9CF0 -1.56%, #E172D0 98.14%)",
      },
      backgroundBlendMode: {
        saturation: "saturation",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};
