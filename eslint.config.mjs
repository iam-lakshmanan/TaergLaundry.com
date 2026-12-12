import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    ".tmp/**",
    ".npm-cache/**",
    ".review/**",
    "node_modules/**",
    "scripts/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
