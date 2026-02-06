#!/usr/bin/env bun
import { readFileSync } from "fs";
import path from "path";

const LICENSE = readFileSync("./LICENSE", "utf-8");
const licenseHeader = `/*\n${LICENSE.split("\n").map(line => ` * ${line}`).join("\n")}\n */\n`;

const pkg = JSON.parse(readFileSync("./package.json", "utf-8"));

const builds = [
    // UMD build for browsers
    {
        entrypoints: ["./src/index.ts"],
        outdir: "./dist",
        target: "browser" as const,
        format: "esm" as const,
        naming: "mozambique-utils.js",
        minify: false,
    },
    // Minified UMD build
    {
        entrypoints: ["./src/index.ts"],
        outdir: "./dist",
        target: "browser" as const,
        format: "esm" as const,
        naming: "mozambique-utils.min.js",
        minify: true,
    },
    // CommonJS build for Node
    {
        entrypoints: ["./src/index.ts"],
        outdir: "./dist",
        target: "node" as const,
        format: "cjs" as const,
        naming: "mozambique-utils.cjs.js",
        minify: false,
        external: ["lodash/isString", "lodash/isEmpty", "lodash/get"],
    },
    // Minified CommonJS build
    {
        entrypoints: ["./src/index.ts"],
        outdir: "./dist",
        target: "node" as const,
        format: "cjs" as const,
        naming: "mozambique-utils.cjs.min.js",
        minify: true,
        external: ["lodash/isString", "lodash/isEmpty", "lodash/get"],
    },
    // ESM build for bundlers
    {
        entrypoints: ["./src/index.ts"],
        outdir: "./dist",
        target: "node" as const,
        format: "esm" as const,
        naming: "mozambique-utils.esm.js",
        minify: false,
        external: ["lodash/isString", "lodash/isEmpty", "lodash/get"],
    },
    // Minified ESM build
    {
        entrypoints: ["./src/index.ts"],
        outdir: "./dist",
        target: "node" as const,
        format: "esm" as const,
        naming: "mozambique-utils.esm.min.js",
        minify: true,
        external: ["lodash/isString", "lodash/isEmpty", "lodash/get"],
    },
];

console.log("🚀 Building mozambique-utils...\n");

for (const config of builds) {
    const result = await Bun.build({
        entrypoints: config.entrypoints,
        outdir: config.outdir,
        target: config.target,
        format: config.format,
        minify: config.minify,
        external: config.external,
        naming: config.naming,
        sourcemap: "external",
    });

    if (!result.success) {
        console.error(`❌ Build failed for ${config.naming}`);
        for (const log of result.logs) {
            console.error(log);
        }
        process.exit(1);
    }

    // Add license header to output files
    const outputFile = path.join(config.outdir, config.naming);
    const content = readFileSync(outputFile, "utf-8");
    const withLicense = licenseHeader + content;
    await Bun.write(outputFile, withLicense);

    console.log(`Built ${config.naming}${config.minify ? " (minified)" : ""}`);
}

// Generate TypeScript declarations using tsc
console.log("\nGenerating TypeScript declarations...");
const tscResult = await Bun.spawn(["bun", "x", "tsc", "--emitDeclarationOnly"], {
    stdout: "inherit",
    stderr: "inherit",
});

await tscResult.exited;

console.log("\nBuild complete!");
