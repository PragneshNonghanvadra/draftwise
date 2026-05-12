# Draftwise Implementation Tasks

Status legend: Not Started | In Progress | Done

| # | Status | Task | Goal | Verification | Commit |
|---|---|---|---|---|---|
| 0 | Done | Create task tracker | Add this file before implementation | Markdown exists | chore: add implementation task tracker |
| 1 | Not Started | Scaffold workspace | Local app skeleton runs | pnpm check | chore: scaffold draftwise workspace |
| 2 | Not Started | Local database foundation | SQLite persists app data locally | pnpm test --filter @draftwise/server | feat: add local storage foundation |
| 3 | Not Started | Shared schemas | Typed domain contracts exist | pnpm test --filter @draftwise/shared | feat: add shared domain schemas |
| 4 | Not Started | Profile Vault CRUD | Profiles can be saved and edited locally | pnpm test | feat: add profile vault |
| 5 | Not Started | Text/Markdown import | TXT and MD profile import works | pnpm test | feat: import text and markdown profiles |
| 6 | Not Started | DOCX import | DOCX profile import works | pnpm test | feat: import docx profiles |
| 7 | Not Started | LLM provider abstraction | OpenAI-compatible BYO key adapter exists | pnpm test | feat: add llm provider abstraction |
| 8 | Not Started | Profile extraction | Imported profile becomes structured facts | pnpm test | feat: extract structured profiles |
| 9 | Not Started | Application workspace | Job-specific workspace is persisted | pnpm test | feat: add application workspace |
| 10 | Not Started | Document generation | Resume and cover letter drafts are structured | pnpm test | feat: generate grounded documents |
| 11 | Not Started | Grounding and ATS checks | Unsupported claims and ATS issues are flagged | pnpm test | feat: validate grounding and ats readiness |
| 12 | Not Started | Review/edit UI | Users can review warnings and edit drafts | pnpm test && pnpm check | feat: add document review workflow |
| 13 | Not Started | Tuning workflow | Revisions affect generated docs only | pnpm test | feat: add grounded document tuning |
| 14 | Not Started | Exports | Resume PDF, cover letter PDF/DOCX export | pnpm test | feat: add deterministic document exports |
| 15 | Not Started | Open-source docs/examples | README, privacy, architecture, roadmap, examples | pnpm check | docs: add project documentation |
