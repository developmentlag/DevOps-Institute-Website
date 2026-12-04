/** Same tokens as the DevOps Institute site. Content is only the DEI sources, so the DevOps build is unchanged. */
const dim = require("../../frontend/tailwind.config.js");

module.exports = {
  ...dim,
  content: ["./src/**/*.js"],
  theme: {
    ...dim.theme,
    extend: {
      ...dim.theme.extend,
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        heading: ['"Plus Jakarta Sans"', "sans-serif"],
      },
    },
  },
};
