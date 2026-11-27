import js from "@eslint/js";
import ts from "typescript-eslint";
export default [
  { ignores: ["dist/**", "node_modules/**", "stitch*/**"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ["**/*.mjs"],
    languageOptions: {
      globals: {
        process: "readonly",
        URL: "readonly",
        console: "readonly",
        fetch: "readonly",
        setTimeout: "readonly",
        document: "readonly",
        window: "readonly",
        sessionStorage: "readonly",
        localStorage: "readonly",
        location: "readonly",
        MouseEvent: "readonly",
        TouchEvent: "readonly",
        Touch: "readonly",
      },
    },
  },
];
