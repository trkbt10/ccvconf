/**
 * @file Custom rule: prohibit re-exports from external packages.
 *
 * Disallows patterns like:
 *   export type { Foo } from "@monorepo/core/dto"
 *   export { bar } from "@monorepo/core/domain"
 *   export * from "@monorepo/core/api-client"
 *
 * Also disallows indirect re-exports:
 *   import type { Foo } from "@monorepo/core/dto"
 *   export type { Foo }               // ← prohibited
 *
 *   import { bar } from "@monorepo/core/domain"
 *   export { bar }                    // ← prohibited
 *   export default bar                // ← prohibited
 *
 * Configurable:
 *   - packagePrefixes: string[] (default: ["@monorepo/"]) - package prefixes to disallow re-exports from
 */

/**
 * Check if a path matches any of the disallowed package prefixes
 * @param {string} path - The import/export path
 * @param {string[]} prefixes - Array of package prefixes to check
 * @returns {string | null} - The matched prefix, or null if no match
 */
function matchesPackagePrefix(path, prefixes) {
  if (!path || typeof path !== "string") {
    return null;
  }

  // Skip relative paths (handled by no-boundary-reexport)
  if (path.startsWith(".")) {
    return null;
  }

  for (const prefix of prefixes) {
    if (path.startsWith(prefix)) {
      return prefix;
    }
  }

  return null;
}

/**
 * Check if this is a re-export (export from) statement
 * @param {object} node - AST node
 * @returns {boolean}
 */
function isReexport(node) {
  return node.source != null;
}

/**
 * @typedef {Object} ExternalImportInfo
 * @property {string} source - The import source path
 * @property {string} matchedPrefix - The matched package prefix
 * @property {'named' | 'default' | 'namespace' | 'type'} type - Type of import
 */

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow re-exports from external packages within the same monorepo",
      recommended: true,
    },
    schema: [
      {
        type: "object",
        properties: {
          packagePrefixes: {
            type: "array",
            items: { type: "string" },
            default: ["@monorepo/"],
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      directReexport:
        "Re-exporting from external package '{{source}}' is prohibited. " +
        "Consumers should import directly from the source package.",
      indirectReexport:
        "Re-exporting '{{name}}' that was imported from '{{source}}'. " +
        "Consumers should import directly from the source package instead of through this module.",
      indirectDefaultExport:
        "Exporting '{{name}}' as default, which was imported from '{{source}}'. " +
        "Consumers should import directly from the source package.",
      indirectNamespaceExport:
        "Re-exporting namespace '{{name}}' from '{{source}}'. " +
        "Consumers should import directly from the source package.",
    },
  },

  create(context) {
    const options = context.options[0] || {};
    const packagePrefixes = options.packagePrefixes ?? ["@monorepo/"];

    /** @type {Map<string, ExternalImportInfo>} */
    const externalImports = new Map();

    function trackImport(node) {
      const sourcePath = node.source?.value;
      if (!sourcePath) {
        return;
      }

      const matchedPrefix = matchesPackagePrefix(sourcePath, packagePrefixes);
      if (!matchedPrefix) {
        return;
      }

      for (const specifier of node.specifiers || []) {
        const localName = specifier.local?.name;
        if (!localName) {
          continue;
        }

        let importType = "named";
        if (specifier.type === "ImportDefaultSpecifier") {
          importType = "default";
        } else if (specifier.type === "ImportNamespaceSpecifier") {
          importType = "namespace";
        }

        // Check if this is a type-only import
        if (node.importKind === "type" || specifier.importKind === "type") {
          importType = "type";
        }

        externalImports.set(localName, {
          source: sourcePath,
          matchedPrefix,
          type: importType,
        });
      }
    }

    function checkDirectReexport(node) {
      if (!isReexport(node)) {
        return;
      }

      const sourcePath = node.source?.value;
      if (!sourcePath) {
        return;
      }

      const matchedPrefix = matchesPackagePrefix(sourcePath, packagePrefixes);
      if (matchedPrefix) {
        context.report({
          node: node.source,
          messageId: "directReexport",
          data: {
            source: sourcePath,
          },
        });
      }
    }

    function checkIndirectReexport(node) {
      // Skip if this is a direct re-export (handled by checkDirectReexport)
      if (node.source != null) {
        return;
      }

      for (const specifier of node.specifiers || []) {
        const localName = specifier.local?.name;
        if (!localName) {
          continue;
        }

        const importInfo = externalImports.get(localName);
        if (importInfo) {
          const messageId = importInfo.type === "namespace" ? "indirectNamespaceExport" : "indirectReexport";

          context.report({
            node: specifier,
            messageId,
            data: {
              name: localName,
              source: importInfo.source,
            },
          });
        }
      }
    }

    function checkExportDefaultDeclaration(node) {
      if (node.declaration?.type === "Identifier") {
        const name = node.declaration.name;
        const importInfo = externalImports.get(name);
        if (importInfo) {
          context.report({
            node: node.declaration,
            messageId: "indirectDefaultExport",
            data: {
              name,
              source: importInfo.source,
            },
          });
        }
      }
    }

    return {
      ImportDeclaration: trackImport,
      ExportAllDeclaration: checkDirectReexport,
      ExportNamedDeclaration(node) {
        checkDirectReexport(node);
        checkIndirectReexport(node);
      },
      ExportDefaultDeclaration: checkExportDefaultDeclaration,
    };
  },
};
