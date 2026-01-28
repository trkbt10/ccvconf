/**
 * Sandbox 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const sandboxSettings = {
  "sandbox.enabled": defineSetting({
    key: "sandbox.enabled",
    label: "Enable Sandbox",
    description: "bash のサンドボックスを有効化（macOS, Linux, WSL2）",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  "sandbox.autoAllowBashIfSandboxed": defineSetting({
    key: "sandbox.autoAllowBashIfSandboxed",
    label: "Auto Allow Bash If Sandboxed",
    description: "サンドボックス化された bash コマンドを自動承認",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  "sandbox.excludedCommands": defineSetting({
    key: "sandbox.excludedCommands",
    label: "Excluded Commands",
    description: "サンドボックス外で実行するコマンド",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: '["docker", "podman"]',
  }),

  "sandbox.allowUnsandboxedCommands": defineSetting({
    key: "sandbox.allowUnsandboxedCommands",
    label: "Allow Unsandboxed Commands",
    description: "dangerouslyDisableSandbox パラメータを許可",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  "sandbox.network.allowUnixSockets": defineSetting({
    key: "sandbox.network.allowUnixSockets",
    label: "Allow Unix Sockets",
    description: "サンドボックス内でアクセス可能な Unix ソケットパス",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: '["/var/run/docker.sock"]',
  }),

  "sandbox.network.allowLocalBinding": defineSetting({
    key: "sandbox.network.allowLocalBinding",
    label: "Allow Local Binding",
    description: "localhost ポートへのバインドを許可（macOS）",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  "sandbox.network.httpProxyPort": defineSetting({
    key: "sandbox.network.httpProxyPort",
    label: "HTTP Proxy Port",
    description: "カスタム HTTP プロキシポート",
    valueType: {
      kind: "number",
      min: 1,
      max: 65535,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "8080",
  }),

  "sandbox.network.socksProxyPort": defineSetting({
    key: "sandbox.network.socksProxyPort",
    label: "SOCKS Proxy Port",
    description: "カスタム SOCKS5 プロキシポート",
    valueType: {
      kind: "number",
      min: 1,
      max: 65535,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "1080",
  }),

  "sandbox.enableWeakerNestedSandbox": defineSetting({
    key: "sandbox.enableWeakerNestedSandbox",
    label: "Enable Weaker Nested Sandbox",
    description: "非特権 Docker 用の弱いサンドボックス（セキュリティが低下）",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "false",
  }),
} as const;
