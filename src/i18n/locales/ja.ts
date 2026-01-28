/**
 * Japanese translations
 */

import type { Translations } from "../types.ts";

export const ja: Translations = {
  settings: {
    // General
    model: {
      label: "モデル",
      description: "会話に使用するAIモデル。",
    },
    language: {
      label: "言語",
      description: "Claude Code が応答に使用する言語（例: japanese, spanish）。",
    },
    outputStyle: {
      label: "出力スタイル",
      description: "システムプロンプトのスタイルを調整（例: Explanatory）。",
    },
    cleanupPeriodDays: {
      label: "クリーンアップ期間",
      description: "古いセッションを自動削除するまでの日数（0 = 即時削除）。",
    },
    autoUpdatesChannel: {
      label: "自動更新チャネル",
      description: "自動更新のリリースチャネル: stable または latest。",
    },
    apiKeyHelper: {
      label: "API キーヘルパー",
      description: "認証値を生成するカスタムスクリプト。",
    },
    plansDirectory: {
      label: "プランディレクトリ",
      description: "プランファイルを保存するディレクトリ。",
    },
    respectGitignore: {
      label: ".gitignore を尊重",
      description: "@ ファイルピッカーが .gitignore を尊重するかどうか。",
    },

    // Permissions
    "permissions.allow": {
      label: "許可ルール",
      description: "確認なしで常に許可されるツールと操作。",
    },
    "permissions.ask": {
      label: "確認ルール",
      description: "実行前に確認を求めるツール。",
    },
    "permissions.deny": {
      label: "拒否ルール",
      description: "常に拒否されるツール（許可ルールより優先）。",
    },
    "permissions.additionalDirectories": {
      label: "追加ディレクトリ",
      description: "Claude がアクセスできる追加の作業ディレクトリ。",
    },
    "permissions.defaultMode": {
      label: "デフォルトモード",
      description: "特定のルールに一致しない場合のデフォルト権限モード。",
    },
    "permissions.disableBypassPermissionsMode": {
      label: "バイパスモード無効化",
      description: "bypassPermissions モードを無効化（managed only）。",
    },

    // Environment
    env: {
      label: "環境変数",
      description: "すべてのセッションに適用される環境変数。",
    },

    // Hooks
    hooks: {
      label: "フック",
      description: "ツール実行の前後に実行するカスタムコマンド。",
    },
    disableAllHooks: {
      label: "全フックを無効化",
      description: "設定を削除せずにすべてのフックを一時的に無効化。",
    },

    // Sandbox
    "sandbox.enabled": {
      label: "サンドボックス有効化",
      description: "サンドボックス環境でコマンドを実行（macOS, Linux, WSL2）。",
    },
    "sandbox.autoAllowBashIfSandboxed": {
      label: "サンドボックス内 Bash 自動許可",
      description: "サンドボックス化された bash コマンドを自動承認。",
    },
    "sandbox.excludedCommands": {
      label: "除外コマンド",
      description: "サンドボックスをバイパスするコマンド。",
    },
    "sandbox.allowUnsandboxedCommands": {
      label: "非サンドボックスコマンド許可",
      description: "dangerouslyDisableSandbox パラメータを許可。",
    },
    "sandbox.network.allowUnixSockets": {
      label: "Unix ソケット許可",
      description: "サンドボックス内でアクセス可能な Unix ソケットパス。",
    },
    "sandbox.network.allowLocalBinding": {
      label: "ローカルバインド許可",
      description: "localhost ポートへのバインドを許可（macOS）。",
    },
    "sandbox.network.httpProxyPort": {
      label: "HTTP プロキシポート",
      description: "サンドボックス用カスタム HTTP プロキシポート。",
    },
    "sandbox.network.socksProxyPort": {
      label: "SOCKS プロキシポート",
      description: "サンドボックス用カスタム SOCKS5 プロキシポート。",
    },
    "sandbox.enableWeakerNestedSandbox": {
      label: "弱いネストサンドボックス",
      description: "非特権 Docker 用の弱いサンドボックス（セキュリティが低下）。",
    },

    // Attribution
    "attribution.commit": {
      label: "コミット帰属表示",
      description: "Git コミットの帰属表示テキスト（トレイラーをサポート）。",
    },
    "attribution.pr": {
      label: "PR 帰属表示",
      description: "プルリクエストの帰属表示テキスト。",
    },

    // MCP
    enableAllProjectMcpServers: {
      label: "プロジェクト MCP サーバー全許可",
      description: "プロジェクトの .mcp.json サーバーをすべて自動承認。",
    },
    enabledMcpjsonServers: {
      label: "有効な MCP サーバー",
      description: ".mcp.json から許可する MCP サーバーの一覧。",
    },
    disabledMcpjsonServers: {
      label: "無効な MCP サーバー",
      description: ".mcp.json から拒否する MCP サーバーの一覧。",
    },
    allowedMcpServers: {
      label: "許可 MCP サーバー",
      description: "設定可能な MCP サーバーの許可リスト（managed only）。",
    },
    deniedMcpServers: {
      label: "拒否 MCP サーバー",
      description: "ブロックする MCP サーバーの拒否リスト（managed only）。",
    },

    // Plugins
    enabledPlugins: {
      label: "有効なプラグイン",
      description: "プラグインの有効/無効状態（形式: name@marketplace）。",
    },
    extraKnownMarketplaces: {
      label: "追加マーケットプレイス",
      description: "利用可能にする追加のプラグインマーケットプレイス。",
    },
    strictKnownMarketplaces: {
      label: "厳格マーケットプレイス",
      description: "許可するプラグインマーケットプレイスソースの許可リスト（managed only）。",
    },

    // UI
    statusLine: {
      label: "ステータスライン",
      description: "カスタムステータスラインのコマンド設定。",
    },
    alwaysThinkingEnabled: {
      label: "常に思考モード",
      description: "拡張思考をデフォルトで有効化。",
    },
    showTurnDuration: {
      label: "ターン所要時間表示",
      description: 'ターン所要時間を表示（例: "Cooked for 1m 6s"）。',
    },
    spinnerTipsEnabled: {
      label: "スピナーヒント",
      description: "Claude 作業中にスピナーにヒントを表示。",
    },
    terminalProgressBarEnabled: {
      label: "ターミナルプログレスバー",
      description: "対応ターミナルでプログレスバーを表示。",
    },
    fileSuggestion: {
      label: "ファイル候補",
      description: "@ ファイルオートコンプリート用のカスタムスクリプト。",
    },
  },

  categories: {
    general: {
      label: "一般",
      description: "Claude Code の基本設定",
    },
    permissions: {
      label: "権限",
      description: "許可するツールと操作を制御",
    },
    environment: {
      label: "環境",
      description: "環境変数とランタイム設定",
    },
    hooks: {
      label: "フック",
      description: "ツール実行の前後に実行されるコマンド",
    },
    sandbox: {
      label: "サンドボックス",
      description: "サンドボックスとセキュリティ設定",
    },
    attribution: {
      label: "帰属表示",
      description: "コミットとPRの帰属設定",
    },
    model: {
      label: "モデル",
      description: "AIモデルの選択と設定",
    },
    plugins: {
      label: "プラグイン",
      description: "プラグインと拡張機能の設定",
    },
    mcp: {
      label: "MCP",
      description: "MCP サーバー設定",
    },
    ui: {
      label: "UI",
      description: "表示・インターフェース設定",
    },
    advanced: {
      label: "詳細設定",
      description: "上級ユーザー向けの詳細設定",
    },
  },

  ui: {
    add: "追加",
    delete: "削除",
    noItems: "項目がありません",
    noSettings: "このカテゴリに設定項目はありません。",
    export: "エクスポート",
    import: "インポート",
    preview: "プレビュー",
    scope: {
      managed: "管理者",
      user: "ユーザー",
      project: "プロジェクト",
      local: "ローカル",
    },
  },
};
