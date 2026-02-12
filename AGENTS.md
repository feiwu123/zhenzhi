# Repository Guidelines

This repository is currently a minimal workspace with no source, test, or build tooling checked in yet. The guidelines below set conventions for new contributors as the project grows; update this file when structure or tooling changes.

## Project Structure & Module Organization

- Keep root-level files limited to top-level docs and configuration (for example, `AGENTS.md`, `README.md`, `.editorconfig`).
- Place source code in `src/` and keep modules small and focused (one responsibility per file).
- Place tests in `tests/` or alongside modules using a consistent suffix (for example, `user.test.ts`).
- Store static assets (images, fixtures) in `assets/` and refer to them by relative paths.

## Build, Test, and Development Commands

- No build or test system is configured yet.
- When tooling is added, document the exact commands here and in `README.md`.
- Example patterns (update to match the chosen stack):
  - `npm run dev` for local development
  - `npm test` for the full test suite
  - `npm run build` for production builds

## Coding Style & Naming Conventions

- Use UTF-8 and LF line endings.
- Indentation: 2 spaces for Markdown/JSON/YAML; 4 spaces for code unless the language community standard differs.
- Naming: files and folders in `kebab-case`, classes in `PascalCase`, functions/variables in `lowerCamelCase`.
- Add and enforce a formatter/linter (for example, Prettier, Black, ESLint) as soon as a language is introduced.

## Testing Guidelines

- No test framework is configured yet.
- Prefer deterministic, fast tests and avoid real network calls.
- Follow a consistent naming pattern like `*.test.*` and group tests by module.

## Commit & Pull Request Guidelines

- This directory is not currently a git repository, so no commit conventions can be inferred.
- If git is initialized, use Conventional Commits (for example, `feat: add login form`, `fix: handle null user`).
- PRs should include a clear summary, rationale, test results, and screenshots for UI changes.

## Security & Configuration Tips

- Do not commit secrets. Use `.env` for local settings and provide `.env.example` with placeholders.
- Document any required environment variables and config files in `README.md`.
