/** DEI Tailwind config. Same default palette and the DevOps font stack. It does not load the DevOps config, so CI does not need that app's node_modules. */
module.exports = {
  content: ["./src/**/*.js"],
  theme: {
    extend: {
      colors: {
        blue: {
          50: "hsl(var(--secondary))",
          600: "hsl(var(--primary))",
          700: "hsl(var(--primary))",
          800: "hsl(221 83% 43%)",
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        heading: ['"Plus Jakarta Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
