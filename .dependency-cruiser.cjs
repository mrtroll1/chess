/** Config for the generated dependency graph (npm run deps). Draws only; enforces no rules. */
module.exports = {
  forbidden: [],
  options: {
    doNotFollow: { path: 'node_modules' },
    // Count `import type` too: a type import is still a dependency between modules.
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'shared/tsconfig.json' },
    // The project's TypeScript (7.0) isn't supported by dependency-cruiser yet; swc parses TS by itself.
    parser: 'swc',
    // shared/src/index.ts only re-exports everything; drawing it would add an edge to every module.
    exclude: { path: '^shared/src/index\\.ts$' },
    // Draw the pieces folder as one node: the interesting edges are into and out of it.
    collapse: '^shared/src/pieces/',
  },
}
