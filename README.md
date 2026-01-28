<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Bun-1.2-F9F1E1?style=flat-square&logo=bun" alt="Bun" />
</p>

# Claude Code Settings Editor

A visual configuration editor for [Claude Code](https://docs.anthropic.com/en/docs/claude-code) settings. Edit your `settings.json` with an intuitive GUI instead of manual JSON editing.

<p align="center">
  <strong>
    <a href="https://trkbt10.github.io/ccvconf/">Try it now</a>
  </strong>
</p>

---

## Features

- **Visual Editor** - Configure Claude Code settings through an intuitive interface
- **Category Navigation** - Settings organized into logical groups (General, Model, Permissions, etc.)
- **Real-time Preview** - See generated JSON as you make changes
- **Import/Export** - Load existing settings or export your configuration
- **i18n Support** - Available in English and Japanese
- **Offline Ready** - Works entirely in your browser, no server required

## Supported Settings

| Category | Description |
|----------|-------------|
| General | Basic configuration options |
| Model | AI model selection and parameters |
| Permissions | Tool execution permissions |
| Environment | Environment variables |
| Hooks | Pre/post execution hooks |
| Sandbox | Sandboxing configuration |
| MCP | MCP server settings |
| UI | Interface preferences |

## Development

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Run tests
bun test

# Type check
bun run typecheck

# Lint
bun run lint

# Build for production
bun run build
```

## Tech Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Framework**: [React 19](https://react.dev/)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Language**: [TypeScript 5.8](https://www.typescriptlang.org/)
- **Syntax Highlighting**: [Shiki](https://shiki.style/)
- **Icons**: [Lucide React](https://lucide.dev/)

## License

[Unlicense](https://unlicense.org/) - Public Domain
