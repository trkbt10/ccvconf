import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier";
import noBoundaryReexport from "./eslint-rules/no-boundary-reexport.js";
import noCrossPackageReexport from "./eslint-rules/no-cross-package-reexport.js";
import noSetStateInUseEffect from "./eslint-rules/no-setstate-in-useeffect.js";
export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/cdk.out/**",
      "eslint-rules/**",
      "doc/**",
      "**/.better-auth-ui-content/**",
    ],
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    plugins: {
      prettier: eslintPluginPrettier,
      "custom-rules": {
        rules: {
          "no-boundary-reexport": noBoundaryReexport,
          "no-cross-package-reexport": noCrossPackageReexport,
          "no-setstate-in-useeffect": noSetStateInUseEffect,
        },
      },
    },
    rules: {
      // Prettier
      "prettier/prettier": "error",

      // interfaceよりtypeを優先
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],

      // 1. ブロック（波括弧）なしの制御文を禁止
      // if (conf) return val; のような記法を禁止
      curly: ["error", "all"],

      // 2. 越境再エクスポートの禁止（間接的なimport→exportも検出）
      // export * from '../..', export { x } from '../..', import { x }; export { x } 等
      "custom-rules/no-boundary-reexport": [
        "error",
        {
          maxParentDepth: 1,
          trackAliases: true,
          trackNamespaceUsage: false,
        },
      ],

      // 4. try-catchのネスト禁止
      // 5. エラー握り潰しパターンの禁止
      // 6. else if 禁止
      "no-restricted-syntax": [
        "error",
        {
          selector: "TryStatement TryStatement",
          message: "try-catchのネストは禁止されています。処理を分割してください。",
        },
        {
          selector: "CatchClause:not([param])",
          message: "catch節には必ずエラー引数を指定し、適切に処理してください。",
        },
        {
          selector: "CatchClause > BlockStatement > ExpressionStatement > UnaryExpression[operator='void']",
          message: "void expressionによるエラー握り潰しは禁止されています。エラーを適切に処理してください。",
        },
        {
          selector: "IfStatement > IfStatement.alternate",
          message: "else if は禁止されています。switch-case または object の key-value で解決してください。",
        },
        // 7. IIFE禁止
        {
          selector: "CallExpression[callee.type='FunctionExpression']",
          message: "IIFEは禁止されています。名前付き関数を定義して呼び出してください。",
        },
        {
          selector: "CallExpression[callee.type='ArrowFunctionExpression']",
          message: "IIFEは禁止されています。名前付き関数を定義して呼び出してください。",
        },
      ],

      // 6. 空のcatchブロック（エラー握り潰し）を禁止
      "no-empty": ["error", { allowEmptyCatch: false }],

      // 7. catchでエラーを使用しない場合もエラー（握り潰し防止）
      // _プレフィックスも許可しない
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          caughtErrors: "all",
        },
      ],
    },
  },
  {
    files: ["**/*.d.ts"],
    rules: {
      "@typescript-eslint/consistent-type-definitions": "off",
    },
  },
  // React: useEffect内でのsetState呼び出しを警告
  {
    files: ["**/*.tsx"],
    rules: {
      "custom-rules/no-setstate-in-useeffect": "warn",
    },
  }
);
