import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#08111f", navy: "#0e1c33", purple: "#7057ff", mint: "#8ce6bd" }, boxShadow: { glow: "0 0 80px rgba(112,87,255,.24)" } } }, plugins: [] } satisfies Config;
