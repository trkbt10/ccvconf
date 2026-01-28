/**
 * @file Custom rule: warn when setState is called inside useEffect
 *
 * Detects patterns like:
 *   useEffect(() => {
 *     setCount(1);           // ← warning
 *   }, []);
 *
 *   useEffect(() => {
 *     if (condition) {
 *       setName("test");     // ← warning (nested in condition)
 *     }
 *   }, [condition]);
 *
 *   useLayoutEffect(() => {
 *     setValue(data);        // ← warning
 *   }, [data]);
 *
 * Configurable:
 *   - setterPattern: RegExp pattern to match setState functions (default: "^set[A-Z]")
 *   - includeLayoutEffect: boolean (default: true) - also check useLayoutEffect
 */

export default {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Warn when setState functions are called inside useEffect, which may cause infinite loops or unnecessary re-renders",
      recommended: false,
    },
    schema: [
      {
        type: "object",
        properties: {
          setterPattern: {
            type: "string",
            default: "^set[A-Z]",
          },
          includeLayoutEffect: {
            type: "boolean",
            default: true,
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      setStateInEffect:
        "Calling '{{name}}' inside {{hookName}} may cause infinite loops or unnecessary re-renders. " +
        "See doc/react-patterns/avoid-setstate-in-useeffect.md for recommended patterns.",
    },
  },

  create(context) {
    const options = context.options[0] || {};
    const setterPatternStr = options.setterPattern ?? "^set[A-Z]";
    const includeLayoutEffect = options.includeLayoutEffect ?? true;

    const setterPattern = new RegExp(setterPatternStr);

    // Built-in functions that start with "set" but are not React state setters
    const ignoredFunctions = new Set([
      "setTimeout",
      "setInterval",
      "setImmediate",
      "setAttribute",
      "setProperty",
      "setItem",
      "setRequestHeader",
    ]);

    const hookNames = ["useEffect"];
    if (includeLayoutEffect) {
      hookNames.push("useLayoutEffect");
    }

    /**
     * Track the current useEffect callback scope depth
     * @type {{ hookName: string; node: object }[]}
     */
    const effectScopes = [];

    /**
     * Check if a node is a useEffect/useLayoutEffect call
     * @param {object} node - CallExpression node
     * @returns {{ isEffect: boolean; hookName: string | null }}
     */
    function isEffectHook(node) {
      if (node.type !== "CallExpression") {
        return { isEffect: false, hookName: null };
      }

      const callee = node.callee;

      // Direct call: useEffect(...)
      if (callee.type === "Identifier" && hookNames.includes(callee.name)) {
        return { isEffect: true, hookName: callee.name };
      }

      // Member call: React.useEffect(...)
      if (
        callee.type === "MemberExpression" &&
        callee.object?.type === "Identifier" &&
        callee.object.name === "React" &&
        callee.property?.type === "Identifier" &&
        hookNames.includes(callee.property.name)
      ) {
        return { isEffect: true, hookName: callee.property.name };
      }

      return { isEffect: false, hookName: null };
    }

    /**
     * Check if a function call matches the setState pattern
     * @param {object} node - CallExpression node
     * @returns {string | null} - The function name if it matches, null otherwise
     */
    function getSetterName(node) {
      if (node.type !== "CallExpression") {
        return null;
      }

      const callee = node.callee;

      // Direct call: setCount(...)
      if (callee.type === "Identifier" && setterPattern.test(callee.name)) {
        // Skip built-in functions that start with "set"
        if (ignoredFunctions.has(callee.name)) {
          return null;
        }
        return callee.name;
      }

      return null;
    }

    /**
     * Get the callback function from useEffect call
     * @param {object} node - CallExpression node
     * @returns {object | null} - The callback function node
     */
    function getEffectCallback(node) {
      const firstArg = node.arguments?.[0];
      if (!firstArg) {
        return null;
      }

      // Arrow function or function expression
      if (firstArg.type === "ArrowFunctionExpression" || firstArg.type === "FunctionExpression") {
        return firstArg;
      }

      return null;
    }

    return {
      CallExpression(node) {
        const { isEffect, hookName } = isEffectHook(node);

        if (isEffect) {
          const callback = getEffectCallback(node);
          if (callback) {
            effectScopes.push({ hookName, node: callback });
          }
          return;
        }

        // Check if we're inside an effect scope and calling a setter
        if (effectScopes.length > 0) {
          const setterName = getSetterName(node);
          if (setterName) {
            // Find which effect scope we're in
            const currentScope = effectScopes[effectScopes.length - 1];
            context.report({
              node,
              messageId: "setStateInEffect",
              data: {
                name: setterName,
                hookName: currentScope.hookName,
              },
            });
          }
        }
      },

      "ArrowFunctionExpression:exit"(node) {
        // Pop scope when exiting the effect callback
        if (effectScopes.length > 0 && effectScopes[effectScopes.length - 1].node === node) {
          effectScopes.pop();
        }
      },

      "FunctionExpression:exit"(node) {
        // Pop scope when exiting the effect callback
        if (effectScopes.length > 0 && effectScopes[effectScopes.length - 1].node === node) {
          effectScopes.pop();
        }
      },
    };
  },
};
