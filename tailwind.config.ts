import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { ink: "#070504", blood: "#7a1420", paper: "#d8c7a0" },
    fontFamily: { display: ["var(--display)", "serif"], body: ["var(--body)", "serif"] },
  } },
} satisfies Config;
