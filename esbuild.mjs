import { build } from "esbuild";

// Bundle the DALI config panel into a single ES module served by the
// integration. Home Assistant frontend elements (ha-card, ha-alert,
// hass-subpage, ...) are provided at runtime, so only lit and the mdi icon
// paths are bundled here.
await build({
  entryPoints: ["custom_components/dali/panel/src/dali-panel.ts"],
  outfile: "custom_components/dali/panel/dali-panel.js",
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2021",
  legalComments: "none",
});
