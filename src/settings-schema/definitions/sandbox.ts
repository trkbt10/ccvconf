/**
 * Sandbox 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const sandboxSettings = {
  "sandbox.enabled": defineSetting({
    key: "sandbox.enabled",
    label: "Enable Sandbox",
    description:
      "Bash コマンドのサンドボックスを有効化します。ファイルシステムとネットワークを分離し、プロジェクト外への影響を防ぎます（macOS, Linux, WSL2 対応）。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.autoAllowBashIfSandboxed": defineSetting({
    key: "sandbox.autoAllowBashIfSandboxed",
    label: "Auto Allow Bash If Sandboxed",
    description:
      "サンドボックス内で実行される Bash コマンドを自動承認します。サンドボックスが有効な場合、確認プロンプトをスキップできます。",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.excludedCommands": defineSetting({
    key: "sandbox.excludedCommands",
    label: "Excluded Commands",
    description:
      "サンドボックス外で実行するコマンドのリスト。Docker や Git など、サンドボックスと互換性のないコマンドを指定します。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: '["docker", "git"]',
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.allowUnsandboxedCommands": defineSetting({
    key: "sandbox.allowUnsandboxedCommands",
    label: "Allow Unsandboxed Commands",
    description:
      "dangerouslyDisableSandbox パラメータによるサンドボックスのエスケープハッチを許可します。特定のコマンドでサンドボックスを一時的に無効化できます。",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.network.allowUnixSockets": defineSetting({
    key: "sandbox.network.allowUnixSockets",
    label: "Allow Unix Sockets",
    description:
      "サンドボックス内でアクセスを許可する Unix ソケットのパスリスト。Docker ソケットや SSH エージェントへのアクセスに使用します。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: '["~/.ssh/agent-socket", "/var/run/docker.sock"]',
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.network.allowLocalBinding": defineSetting({
    key: "sandbox.network.allowLocalBinding",
    label: "Allow Local Binding",
    description:
      "サンドボックス内から localhost ポートへのバインドを許可します。開発サーバーの起動などに必要です（macOS のみ）。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.network.httpProxyPort": defineSetting({
    key: "sandbox.network.httpProxyPort",
    label: "HTTP Proxy Port",
    description: "サンドボックスのカスタム HTTP プロキシポート。ネットワークアクセスの制御に使用します。",
    valueType: {
      kind: "number",
      min: 1,
      max: 65535,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "8080",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.network.socksProxyPort": defineSetting({
    key: "sandbox.network.socksProxyPort",
    label: "SOCKS Proxy Port",
    description: "サンドボックスのカスタム SOCKS5 プロキシポート。ネットワークアクセスの制御に使用します。",
    valueType: {
      kind: "number",
      min: 1,
      max: 65535,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "8081",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),

  "sandbox.enableWeakerNestedSandbox": defineSetting({
    key: "sandbox.enableWeakerNestedSandbox",
    label: "Enable Weaker Nested Sandbox",
    description:
      "非特権 Docker 環境（Linux/WSL2）用の弱いネストサンドボックスを有効化します。セキュリティが低下するため、必要な場合のみ使用してください。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "sandbox",
    scopes: ["managed", "user", "project", "local"],
    example: "false",
    docUrl: "https://code.claude.com/docs/en/settings#sandbox-settings",
  }),
} as const;
