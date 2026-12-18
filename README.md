# Tobam Assessment

A single-person task board. Each task has a checklist, and how much of the checklist is ticked decides which column the task sits in:

- **To do**: nothing ticked yet
- **In progress**: some items ticked
- **Completed**: every item ticked

## What you can do

- Create a task with a name, due date, optional description and at least one checklist item ("Add new", "Add new task" on To do, or the **+** in the sidebar).
- Expand a task's **Progress** to tick or untick checklist items; the task moves column as you go.
- Edit or delete a task from its **⋯** menu.
- Search tasks by name or description, filter to **Overdue** or **Due soon** (due within 3 days), and sort by due date, name or newest.
- Show a single column from the sidebar, which also shows live counts.

Due-date badges turn red when a task is overdue and amber when it's due soon; completed tasks always show a plain badge.

## Where data lives

Tasks are saved in your browser's local storage. There is no server and no account, so your board stays in the browser and device you used, and clearing site data erases it. A first visit starts with four sample tasks. See [docs/adr](docs/adr) for why, and [GLOSSARY.md](GLOSSARY.md) for the terms used.

## Development

This project uses [bun](https://bun.sh) as its package manager. `bun.lock` is the only lockfile, so don't install with npm, yarn or pnpm.

```bash
bun install
bun run dev
```
