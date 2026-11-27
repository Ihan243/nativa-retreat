const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync(
  "stitch_nativa_boutique_retreat_website/nativa_homepage/code.html",
  "utf8",
);
const config = html.match(
  /<script id="tailwind-config">([\s\S]*?)<\/script>/,
)[1];
const context = {};
vm.runInNewContext(config, context);
module.exports = {
  ...context.tailwind.config,
  content: ["./dist/**/*.html"],
  plugins: [require("@tailwindcss/forms")],
};
