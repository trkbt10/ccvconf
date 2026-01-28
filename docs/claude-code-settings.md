# Claude Code Settings Reference

> Source: https://docs.anthropic.com/en/docs/claude-code/settings
> Last updated: 2025-01-28

## Configuration File Locations

| Scope | Path | Shared | File Names |
|-------|------|--------|-----------|
| **Managed** | System-level | Yes (IT-deployed) | `managed-settings.json`, `managed-mcp.json` |
| **User** | `~/.claude/` | No | `settings.json`, `agents/`, `CLAUDE.md` |
| **Project** | `.claude/` | Yes (git-committed) | `settings.json`, `agents/`, `.mcp.json`, `CLAUDE.md` |
| **Local** | `.claude/` | No (gitignored) | `*.local.json`, `CLAUDE.local.md` |

## Settings Precedence (Highest to Lowest)

1. **Managed settings** (`managed-settings.json`) - Cannot be overridden
2. **Command-line arguments** - Session-specific
3. **Local project settings** (`.claude/settings.local.json`) - Personal overrides
4. **Shared project settings** (`.claude/settings.json`) - Team settings
5. **User settings** (`~/.claude/settings.json`) - Personal global

---

## Core Settings

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `model` | string | — | Model ID (e.g., `claude-sonnet-4-20250514`) |
| `language` | string | — | Response language (e.g., `japanese`, `spanish`) |
| `outputStyle` | string | — | System prompt style (e.g., `Explanatory`) |
| `cleanupPeriodDays` | number | `30` | Days before inactive session cleanup (0 = immediate) |
| `autoUpdatesChannel` | enum | `latest` | `stable` \| `latest` |
| `plansDirectory` | string | `~/.claude/plans` | Plan files location |
| `respectGitignore` | boolean | `true` | Honor .gitignore in file picker |

### Authentication Settings

| Key | Type | Description |
|-----|------|-------------|
| `forceLoginMethod` | enum | `claudeai` \| `console` |
| `forceLoginOrgUUID` | string | Organization UUID |
| `apiKeyHelper` | string | Script path for API key generation |

---

## Permissions Settings

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `permissions.allow` | array\<string\> | `[]` | Always allow rules |
| `permissions.ask` | array\<string\> | `[]` | Ask before executing rules |
| `permissions.deny` | array\<string\> | `[]` | Always deny rules (highest priority) |
| `permissions.additionalDirectories` | array\<string\> | `[]` | Extra accessible directories |
| `permissions.defaultMode` | enum | — | `acceptEdits` \| `askEdits` \| `readOnly` \| `bypassPermissions` |
| `permissions.disableBypassPermissionsMode` | enum | — | `disable` (managed only) |

### Permission Rule Format

```
Tool or Tool(specifier)
```

#### Supported Tools

| Tool | Description | Example |
|------|-------------|---------|
| `Bash` | Shell commands | `Bash(npm run *)` |
| `Read` | File read | `Read(./.env)` |
| `Write` | File write | `Write(./secrets/**)` |
| `Edit` | File edit | `Edit(./src/**)` |
| `Glob` | File search | `Glob(**/*.ts)` |
| `Grep` | Content search | `Grep(./src/**)` |
| `WebFetch` | HTTP requests | `WebFetch(domain:github.com)` |
| `Task` | Subagent tasks | `Task(*)` |
| `Skill` | Custom skills | `Skill(ts-refine)` |
| `NotebookRead` | Jupyter read | `NotebookRead` |
| `NotebookEdit` | Jupyter edit | `NotebookEdit` |
| `MCP` | MCP tools | `MCP(*)`, `mcp__server-name` |

#### Pattern Examples

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Bash(npm run test *)",
      "Bash(git commit *)",
      "Bash(* --version)",
      "Read(~/.zshrc)"
    ],
    "ask": [
      "Bash(git push *)"
    ],
    "deny": [
      "Bash(curl *)",
      "Bash(rm -rf /)",
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)",
      "WebFetch",
      "NotebookRead",
      "NotebookEdit"
    ]
  }
}
```

---

## Attribution Settings

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `attribution.commit` | string | `🤖 Generated...` | Git commit message attribution |
| `attribution.pr` | string | `🤖 Generated...` | PR description attribution |

---

## Sandbox Settings

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `sandbox.enabled` | boolean | `false` | Enable command sandboxing |
| `sandbox.autoAllowBashIfSandboxed` | boolean | `true` | Auto-allow Bash in sandbox |
| `sandbox.excludedCommands` | array\<string\> | `[]` | Commands to run outside sandbox |
| `sandbox.allowUnsandboxedCommands` | boolean | `true` | Allow escape hatch |
| `sandbox.network.allowUnixSockets` | array\<string\> | `[]` | Allowed Unix sockets |
| `sandbox.network.allowLocalBinding` | boolean | `false` | Allow localhost binding |
| `sandbox.network.httpProxyPort` | number | auto | HTTP proxy port (1-65535) |
| `sandbox.network.socksProxyPort` | number | auto | SOCKS proxy port (1-65535) |
| `sandbox.enableWeakerNestedSandbox` | boolean | `false` | Weaker sandbox for Docker |

---

## Hooks Settings

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `hooks` | object | `{}` | Hook definitions |
| `disableAllHooks` | boolean | `false` | Disable all hooks |
| `allowManagedHooksOnly` | boolean | `false` | Only managed hooks (managed only) |

### Hook Events

- `PreToolUse` - Before tool execution
- `PostToolUse` - After tool execution
- `Stop` - Agent stops
- `Notification` - Notification triggered
- `SubagentStop` - Subagent stops

### Hook Structure

```json
{
  "hooks": {
    "PreToolUse": {
      "Bash": "echo 'Running command...'"
    },
    "PostToolUse": {
      "Edit": "prettier --write $CLAUDE_FILE_PATH"
    }
  }
}
```

---

## MCP Server Settings

| Key | Type | Default | Scope | Description |
|-----|------|---------|-------|-------------|
| `enableAllProjectMcpServers` | boolean | `false` | all | Auto-enable project MCP servers |
| `enabledMcpjsonServers` | array\<string\> | `[]` | all | Allowed server names |
| `disabledMcpjsonServers` | array\<string\> | `[]` | all | Blocked server names |
| `allowedMcpServers` | array\<object\> | undefined | managed | Server allowlist |
| `deniedMcpServers` | array\<object\> | `[]` | managed | Server blocklist |

### Server Config Format

```json
{
  "allowedMcpServers": [
    { "serverName": "github" },
    { "serverName": "memory" }
  ],
  "deniedMcpServers": [
    { "serverName": "filesystem" }
  ]
}
```

---

## Plugin Settings

| Key | Type | Scope | Description |
|-----|------|-------|-------------|
| `enabledPlugins` | object | user, project, local | `{pluginId: boolean}` |
| `extraKnownMarketplaces` | object | project | Custom marketplaces |
| `strictKnownMarketplaces` | array\<object\> | managed | Allowed sources only |

### Plugin Format

```json
{
  "enabledPlugins": {
    "formatter@acme-tools": true,
    "deployer@acme-tools": false
  }
}
```

### Marketplace Source Types

- `github` - GitHub repo
- `git` - Git URL
- `url` - Direct URL
- `npm` - NPM package
- `file` - Local file
- `directory` - Local directory
- `hostPattern` - Host pattern

---

## UI Settings

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `alwaysThinkingEnabled` | boolean | `false` | Enable extended thinking |
| `showTurnDuration` | boolean | `true` | Show response time |
| `spinnerTipsEnabled` | boolean | `true` | Show tips in spinner |
| `terminalProgressBarEnabled` | boolean | `true` | Show progress bar |
| `statusLine` | object | — | Custom status line script |
| `fileSuggestion` | object | — | Custom file picker script |

### Command Object Format

```json
{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/statusline.sh"
  },
  "fileSuggestion": {
    "type": "command",
    "command": "~/.claude/file-suggest.sh"
  }
}
```

---

## Environment Settings

| Key | Type | Description |
|-----|------|-------------|
| `env` | object | Environment variables `{key: value}` |

```json
{
  "env": {
    "NODE_ENV": "development",
    "DEBUG": "1"
  }
}
```

---

## Tool Argument Types

| Tool | Argument Type | Example |
|------|---------------|---------|
| `Bash` | prompt (command pattern) | `npm run *` |
| `Read` | path (file path) | `./.env` |
| `Write` | path | `./secrets/**` |
| `Edit` | path | `./src/**` |
| `Glob` | path | `**/*.ts` |
| `Grep` | path | `./src/**` |
| `WebFetch` | optional-prompt (domain) | `domain:github.com` |
| `Task` | prompt | `*` |
| `Skill` | prompt | `ts-refine` |
| `NotebookRead` | none | — |
| `NotebookEdit` | none | — |
| `WebSearch` | none | — |
| `AskUserQuestion` | none | — |
| `mcp__*` | none | — |
