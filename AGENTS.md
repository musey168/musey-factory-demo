# AGENTS.md

这是一个很小的 Node.js ESM 项目。用标准库，不引入额外依赖。

- 测试：`npm test`
- 演示部署：`npm run deploy`
- 改代码后必须运行测试，再提交和开 PR。

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `musey168/musey-factory-demo`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
