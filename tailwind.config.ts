import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand-tinted neutrals + sampled brand blue. Paper matches the frame background exactly.
        paper: "#E9E5DF", // seamless-blend tone (matched to the exploded-view frames)
        stage: "#E7E4DD", // cutaway theatre background
        ink: "#0C1220", // deep ink-navy for the dark "theatre brackets"
        graphite: "#171A1F", // near-black text on paper
        cobalt: "#0093FF", // official HydroSox brand blue (sampled from the logo)
        cobaltDeep: "#0A74D6",
        mute: "#6A6E73", // mid neutral for support copy
        line: "#DED9D0", // hairline on paper
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;
