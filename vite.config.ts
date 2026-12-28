import { defineConfig } from "vite-plus";
import { glob } from "glob";
import { fileURLToPath } from "node:url";

export default defineConfig({
	resolve: {
		alias: [
			{
				// Used by the `@jsxImportSource $self` pragma in tests
				find: /^\$self\/jsx(-dev)?-runtime$/,
				replacement: fileURLToPath(new URL("./src/jsx-runtime.ts", import.meta.url)),
			},
		],
	},
	staged: {
		"*": "vp check --fix",
	},
	fmt: {
		ignorePatterns: [
			"package.json",
			"jsr.json",
			"pnpm-lock.yaml",
			".release-please-manifest.json",
			"CHANGELOG.md",
		],
		useTabs: true,
	},
	pack: {
		entry: [
			"./src/index.ts",
			"./src/jsx-runtime.ts",
			"./src/jsx-dev-runtime.ts",
			"./src/selector.ts",
			...(await glob("./src/transformers/*.ts")),
		],
		exports: true,
		format: ["esm", "cjs"],
		// Keep `require(...).default` working for modules with only a default export
		cjsDefault: false,
		dts: true,
		sourcemap: true,
	},
});
