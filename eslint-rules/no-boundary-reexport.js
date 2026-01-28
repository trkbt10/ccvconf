/**
 * @file Custom rule: prohibit re-exports that cross module boundaries.
 *
 * Disallows patterns like:
 *   export * from '../../something'
 *   export { foo } from '../../../bar'
 *
 * Also disallows indirect re-exports:
 *   import { foo } from '../domain/bar'
 *   export { foo }                    // ← prohibited
 *   export default foo                // ← prohibited
 *   export { foo as bar }             // ← prohibited (tracks renamed)
 *
 * TypeScript-specific:
 *   import type { Foo } from '../../bar'
 *   export type { Foo }               // ← prohibited
 *
 * Namespace imports:
 *   import * as ns from '../../bar'
 *   export { ns }                     // ← prohibited
 *
 * Variable aliasing (enabled by default):
 *   import { foo } from '../../bar'
 *   const bar = foo
 *   export { bar }                    // ← prohibited
 *
 * Sibling directory re-exports (enabled by default):
 *   // In dto/billing.ts:
 *   export { foo } from '../domain/billing'  // ← prohibited (crosses dto→domain boundary)
 *
 * Configurable:
 *   - maxParentDepth: number (default: 1)
 *   - trackAliases: boolean (default: true) - enables variable aliasing detection
 *   - trackNamespaceUsage: boolean (default: false) - warns on namespace member exports
 *   - disallowSiblingReexport: boolean (default: true) - disallows re-exports from sibling directories
 */

/**
 * Count how many parent directory traversals (..) are in a path
 * @param {string} path - The import/export path
 * @returns {number} - Number of parent traversals
 */
function countParentTraversals(path) {
  if (!path || typeof path !== "string") {
    return 0;
  }
  if (!path.startsWith(".")) {
    return 0;
  }

  const parts = path.split("/");
  let count = 0;
  for (const part of parts) {
    if (part === "..") {
      count++;
    } else if (part !== ".") {
      break;
    }
  }
  return count;
}

/**
 * Check if a path is a sibling directory path (goes up then into another directory)
 * Examples:
 *   "../domain/foo" -> { isSibling: true, siblingDir: "domain" }
 *   "../foo" -> { isSibling: false } (file, not directory)
 *   "../../foo/bar" -> { isSibling: false } (goes up 2 levels)
 *   "./foo" -> { isSibling: false } (same directory)
 * @param {string} path - The import/export path
 * @returns {{ isSibling: boolean, siblingDir?: string }}
 */
function checkSiblingPath(path) {
  if (!path || typeof path !== "string") {
    return { isSibling: false };
  }

  const parts = path.split("/");

  // Must start with exactly one ".."
  if (parts[0] !== ".." || parts[1] === "..") {
    return { isSibling: false };
  }

  // Must have at least 3 parts: "..", "sibling", "something"
  // This ensures it's going into a sibling directory, not just a sibling file
  if (parts.length < 3) {
    return { isSibling: false };
  }

  const siblingDir = parts[1];
  // Sibling directory name should be a valid directory name (not "." or "..")
  if (!siblingDir || siblingDir === "." || siblingDir === "..") {
    return { isSibling: false };
  }

  return { isSibling: true, siblingDir };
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
 * @typedef {Object} ImportInfo
 * @property {string} source - The import source path
 * @property {number} depth - Number of parent directory traversals
 * @property {'named' | 'default' | 'namespace'} type - Type of import
 * @property {boolean} [isSibling] - Whether this is a sibling directory import
 * @property {string} [siblingDir] - The sibling directory name (if isSibling is true)
 */

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow re-exports that traverse multiple parent directories, including indirect patterns",
      recommended: true,
    },
    schema: [
      {
        type: "object",
        properties: {
          maxParentDepth: {
            type: "integer",
            minimum: 0,
            default: 1,
          },
          trackAliases: {
            type: "boolean",
            default: true,
          },
          trackNamespaceUsage: {
            type: "boolean",
            default: false,
          },
          disallowSiblingReexport: {
            type: "boolean",
            default: true,
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      deepReexport:
        "Re-export crosses {{depth}} parent directories (max allowed: {{max}}). " +
        "Deep re-exports violate module boundaries. Consider importing directly from the source.",
      siblingReexport:
        "Re-export from sibling directory '{{siblingDir}}' via '{{source}}'. " +
        "Cross-boundary re-exports between sibling directories are prohibited.",
      indirectReexport:
        "Re-exporting '{{name}}' that was imported from '{{source}}' ({{depth}} parent dirs). " +
        "This circumvents module boundary rules. Import directly from the source instead.",
      indirectSiblingReexport:
        "Re-exporting '{{name}}' imported from sibling directory '{{siblingDir}}' via '{{source}}'. " +
        "Cross-boundary re-exports between sibling directories are prohibited.",
      indirectDefaultExport:
        "Exporting '{{name}}' as default, which was imported from '{{source}}' ({{depth}} parent dirs). " +
        "This circumvents module boundary rules. Import directly from the source instead.",
      indirectDefaultSiblingExport:
        "Exporting '{{name}}' as default, imported from sibling directory '{{siblingDir}}' via '{{source}}'. " +
        "Cross-boundary re-exports between sibling directories are prohibited.",
      indirectAliasExport:
        "Exporting '{{exportName}}' which aliases '{{originalName}}' imported from '{{source}}' ({{depth}} parent dirs). " +
        "This circumvents module boundary rules.",
      indirectAliasSiblingExport:
        "Exporting '{{exportName}}' which aliases '{{originalName}}' imported from sibling directory '{{siblingDir}}' via '{{source}}'. " +
        "Cross-boundary re-exports between sibling directories are prohibited.",
      namespaceReexport:
        "Re-exporting namespace '{{name}}' imported from '{{source}}' ({{depth}} parent dirs). " +
        "Namespace re-exports circumvent module boundary rules.",
      namespaceSiblingReexport:
        "Re-exporting namespace '{{name}}' imported from sibling directory '{{siblingDir}}' via '{{source}}'. " +
        "Cross-boundary re-exports between sibling directories are prohibited.",
      namespaceUsageExport:
        "Exporting '{{name}}' which uses namespace '{{namespace}}' from '{{source}}' ({{depth}} parent dirs). " +
        "Consider importing specific members directly.",
    },
  },

  create(context) {
    const options = context.options[0] || {};
    const maxParentDepth = options.maxParentDepth ?? 1;
    const trackAliases = options.trackAliases ?? true;
    const trackNamespaceUsage = options.trackNamespaceUsage ?? false;
    const disallowSiblingReexport = options.disallowSiblingReexport ?? true;

    /** @type {Map<string, ImportInfo>} */
    const boundaryImports = new Map();

    /** @type {Map<string, string>} Map<aliasName, originalName> */
    const variableAliases = new Map();

    /** @type {Set<string>} */
    const boundaryNamespaces = new Set();

    function trackImport(node) {
      const sourcePath = node.source?.value;
      if (!sourcePath) {
        return;
      }

      const depth = countParentTraversals(sourcePath);
      const siblingInfo = disallowSiblingReexport ? checkSiblingPath(sourcePath) : { isSibling: false };

      // Track if depth exceeds max OR if it's a sibling import (when disallowSiblingReexport is enabled)
      if (depth <= maxParentDepth && !siblingInfo.isSibling) {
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
          boundaryNamespaces.add(localName);
        }

        boundaryImports.set(localName, {
          source: sourcePath,
          depth,
          type: importType,
          isSibling: siblingInfo.isSibling,
          siblingDir: siblingInfo.siblingDir,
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

      const depth = countParentTraversals(sourcePath);

      if (depth > maxParentDepth) {
        context.report({
          node: node.source,
          messageId: "deepReexport",
          data: {
            depth: String(depth),
            max: String(maxParentDepth),
          },
        });
        return;
      }

      // Check for sibling directory re-exports
      if (disallowSiblingReexport) {
        const siblingInfo = checkSiblingPath(sourcePath);
        if (siblingInfo.isSibling) {
          context.report({
            node: node.source,
            messageId: "siblingReexport",
            data: {
              siblingDir: siblingInfo.siblingDir,
              source: sourcePath,
            },
          });
        }
      }
    }

    function resolveAlias(name) {
      const visited = new Set();
      let current = name;

      while (variableAliases.has(current)) {
        if (visited.has(current)) {
          return null;
        }
        visited.add(current);
        current = variableAliases.get(current);
      }

      return current !== name ? current : null;
    }

    function checkIndirectReexport(node) {
      if (node.source != null) {
        return;
      }

      for (const specifier of node.specifiers || []) {
        const localName = specifier.local?.name;
        if (!localName) {
          continue;
        }

        const importInfo = boundaryImports.get(localName);
        if (importInfo) {
          let messageId;
          if (importInfo.isSibling) {
            messageId = importInfo.type === "namespace" ? "namespaceSiblingReexport" : "indirectSiblingReexport";
          } else {
            messageId = importInfo.type === "namespace" ? "namespaceReexport" : "indirectReexport";
          }

          context.report({
            node: specifier,
            messageId,
            data: {
              name: localName,
              namespace: localName,
              source: importInfo.source,
              depth: String(importInfo.depth),
              siblingDir: importInfo.siblingDir,
            },
          });
          continue;
        }

        if (trackAliases) {
          const originalName = resolveAlias(localName);
          if (originalName && boundaryImports.has(originalName)) {
            const aliasImportInfo = boundaryImports.get(originalName);
            const messageId = aliasImportInfo.isSibling ? "indirectAliasSiblingExport" : "indirectAliasExport";
            context.report({
              node: specifier,
              messageId,
              data: {
                exportName: localName,
                originalName,
                source: aliasImportInfo.source,
                depth: String(aliasImportInfo.depth),
                siblingDir: aliasImportInfo.siblingDir,
              },
            });
          }
        }
      }
    }

    function checkExportDefaultDeclaration(node) {
      if (node.declaration?.type === "Identifier") {
        const name = node.declaration.name;
        const importInfo = boundaryImports.get(name);
        if (importInfo) {
          const messageId = importInfo.isSibling ? "indirectDefaultSiblingExport" : "indirectDefaultExport";
          context.report({
            node: node.declaration,
            messageId,
            data: {
              name,
              source: importInfo.source,
              depth: String(importInfo.depth),
              siblingDir: importInfo.siblingDir,
            },
          });
          return;
        }

        if (trackAliases) {
          const originalName = resolveAlias(name);
          if (originalName && boundaryImports.has(originalName)) {
            const aliasImportInfo = boundaryImports.get(originalName);
            const messageId = aliasImportInfo.isSibling ? "indirectAliasSiblingExport" : "indirectAliasExport";
            context.report({
              node: node.declaration,
              messageId,
              data: {
                exportName: name,
                originalName,
                source: aliasImportInfo.source,
                depth: String(aliasImportInfo.depth),
                siblingDir: aliasImportInfo.siblingDir,
              },
            });
          }
        }
      }
    }

    function trackVariableAlias(node) {
      if (!trackAliases) {
        return;
      }

      for (const decl of node.declarations || []) {
        // Only track simple: const bar = foo
        if (decl.id?.type === "Identifier" && decl.init?.type === "Identifier") {
          const aliasName = decl.id.name;
          const sourceName = decl.init.name;

          if (boundaryImports.has(sourceName) || variableAliases.has(sourceName)) {
            variableAliases.set(aliasName, sourceName);
          }
        }
      }
    }

    function checkForNamespaceUsage(expr, exportedName) {
      if (!expr) {
        return;
      }

      if (expr.type === "MemberExpression" && expr.object?.type === "Identifier") {
        const nsName = expr.object.name;
        if (boundaryNamespaces.has(nsName)) {
          const importInfo = boundaryImports.get(nsName);
          context.report({
            node: expr,
            messageId: "namespaceUsageExport",
            data: {
              name: exportedName || "value",
              namespace: nsName,
              source: importInfo.source,
              depth: String(importInfo.depth),
            },
          });
        }
      }
    }

    function checkExportedVariableDeclaration(node) {
      if (!trackNamespaceUsage || !node.declaration) {
        return;
      }

      if (node.declaration.type !== "VariableDeclaration") {
        return;
      }

      for (const decl of node.declaration.declarations || []) {
        checkForNamespaceUsage(decl.init, decl.id?.name);
      }
    }

    return {
      ImportDeclaration: trackImport,
      ExportAllDeclaration: checkDirectReexport,
      ExportNamedDeclaration(node) {
        checkDirectReexport(node);
        checkIndirectReexport(node);
        checkExportedVariableDeclaration(node);
      },
      ExportDefaultDeclaration: checkExportDefaultDeclaration,
      VariableDeclaration: trackVariableAlias,
    };
  },
};
