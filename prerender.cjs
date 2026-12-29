// Reuse CRA's JSX, TypeScript and asset loaders so server and browser markup match.
process.env.NODE_ENV = "production";
const fs = require("node:fs");
const path = require("node:path");
const webpack = require("webpack");
const cra = require("react-scripts/config/webpack.config")("production");

const cache = path.resolve("node_modules/.cache/prerender");
const rules = cra.module.rules.find(rule => rule.oneOf).oneOf;
webpack({
  mode: "production",
  target: "node",
  entry: "./src/prerender.jsx",
  output: {
    path: cache,
    filename: "render.cjs",
    library: {type: "commonjs2"},
    publicPath: cra.output.publicPath,
    assetModuleFilename: cra.output.assetModuleFilename,
  },
  resolve: cra.resolve,
  module: {rules: [{oneOf: [{test: /\.css$/, type: "asset/source"}, ...rules]}]},
  optimization: {minimize: false},
}, (error, stats) => {
  if (error) throw error;
  if (stats.hasErrors()) throw new Error(stats.toString({all: false, errors: true}));

  const {head, body} = require(path.join(cache, "render.cjs")).render();
  const index = path.join(cra.output.path, "index.html");
  const html = fs.readFileSync(index, "utf8");
  const root = /<div id="?root"?><\/div>/;
  if (!root.test(html) || !html.includes("</head>") || !head.includes("application/ld+json") || !body.includes("<h1")) {
    throw new Error("Missing HTML template or prerendered SEO content");
  }
  fs.writeFileSync(index, html
    .replace("</head>", () => head + "</head>")
    .replace(root, () => `<div id="root">${body}</div>`));
});
