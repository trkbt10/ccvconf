import { RuleTester } from "eslint";
import tseslint from "typescript-eslint";
import rule from "./no-boundary-reexport.js";

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    parser: tseslint.parser,
  },
});

ruleTester.run("no-boundary-reexport", rule, {
  valid: [
    // Same directory imports are allowed
    {
      code: `export { foo } from './foo';`,
    },
    // Single parent level is allowed by default
    {
      code: `export { foo } from '../foo';`,
    },
    // Sibling file (not directory) is allowed
    {
      code: `export { foo } from '../sibling';`,
    },
    // Disabled sibling check allows sibling directory re-exports
    {
      code: `export { foo } from '../domain/billing';`,
      options: [{ disallowSiblingReexport: false }],
    },
    // Indirect exports from same directory
    {
      code: `
        import { foo } from './local';
        export { foo };
      `,
    },
    // Type re-exports from same directory
    {
      code: `
        import type { Foo } from './types';
        export type { Foo };
      `,
    },
  ],

  invalid: [
    // Deep re-export (2 levels)
    {
      code: `export { foo } from '../../deep/foo';`,
      errors: [{ messageId: "deepReexport" }],
    },
    // Deep re-export (3 levels)
    {
      code: `export * from '../../../very/deep/foo';`,
      errors: [{ messageId: "deepReexport" }],
    },
    // Sibling directory re-export (dto -> domain)
    {
      code: `export { foo } from '../domain/billing';`,
      errors: [{ messageId: "siblingReexport" }],
    },
    // Sibling directory re-export with type
    {
      code: `export type { Foo } from '../domain/types';`,
      errors: [{ messageId: "siblingReexport" }],
    },
    // Export all from sibling directory
    {
      code: `export * from '../sibling/module';`,
      errors: [{ messageId: "siblingReexport" }],
    },
    // Indirect re-export from sibling directory
    {
      code: `
        import { foo } from '../domain/billing';
        export { foo };
      `,
      errors: [{ messageId: "indirectSiblingReexport" }],
    },
    // Indirect type re-export from sibling directory
    {
      code: `
        import type { Foo } from '../domain/types';
        export type { Foo };
      `,
      errors: [{ messageId: "indirectSiblingReexport" }],
    },
    // Indirect default export from sibling directory
    {
      code: `
        import foo from '../domain/billing';
        export default foo;
      `,
      errors: [{ messageId: "indirectDefaultSiblingExport" }],
    },
    // Namespace re-export from sibling directory
    {
      code: `
        import * as billing from '../domain/billing';
        export { billing };
      `,
      errors: [{ messageId: "namespaceSiblingReexport" }],
    },
    // Alias re-export from sibling directory
    {
      code: `
        import { foo } from '../domain/billing';
        const bar = foo;
        export { bar };
      `,
      errors: [{ messageId: "indirectAliasSiblingExport" }],
    },
    // Deep indirect re-export (still uses depth message)
    {
      code: `
        import { foo } from '../../deep/module';
        export { foo };
      `,
      errors: [{ messageId: "indirectReexport" }],
    },
  ],
});

console.log("All tests passed!");
