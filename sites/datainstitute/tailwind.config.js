/** DEI Tailwind config. Same default palette and the DevOps font stack. It does not load the DevOps config, so CI does not need that app's node_modules. */
module.exports = {
  content: ["./src/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        heading: ['"Plus Jakarta Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
