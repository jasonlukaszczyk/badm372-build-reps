# badm372-build-reps #
## Name: Jason Lukaszczyk ##
### A Git and GitHub may seem similar but there are differences between the two. A Git is a version-control tool that runs on your computer and monitors changes made to work or in files, especially with code. Git allows you to track these changes such that you can create new versions, undo mistakes, compare changes, and do much more. GitHub is a cloud-based online platform that hosts Git repositories, meaning it add collaboration focused features such as pull request, issue tracking, code reveiws, automated workflows, and more. ###

### This repository will be used to track and keep record of all my build reps and testing I will do in developing and finetuning my information system project. This will be a repository of my work, trials, tests, and successful iterations. ###

---

## Exploration Build Reps

Two small, independent browser tools built as AI-first practice artifacts. Each tool runs locally with no installation, account, or network connection.

### Reps

#### 1. Inbox Triage Board

The [Inbox Triage Board](./inbox-triage-board/) helps me turn email overload into three decisions: **Do today**, **Reply later**, or **Reference only**. It is the Pain Detective rep because it addresses a problem I personally experience: important messages getting buried in a large inbox.

Open [`inbox-triage-board/index.html`](./inbox-triage-board/index.html) in a modern browser. Its [README](./inbox-triage-board/README.md) includes verification steps and its [rep note](./inbox-triage-board/REP_NOTE.md) discloses AI assistance and verification.

#### 2. AI Work Compass

The [AI Work Compass](./ai-work-compass/) helps me keep an AI-assisted work session connected to its original goal, evidence, next action, and stopping condition instead of drifting down unrelated research paths.

Open [`ai-work-compass/index.html`](./ai-work-compass/index.html) in a modern browser. Its [README](./ai-work-compass/README.md) includes verification steps and its [rep note](./ai-work-compass/REP_NOTE.md) discloses AI assistance and verification.

### Scope and privacy

Both tools save data only in the browser's local storage. Neither connects to email, Canvas, GitHub, or the team project. Do not enter passwords, API keys, grades, or other confidential information.

### Verify both reps

Each rep runs by opening its `index.html` in a browser. To re-run the README verification steps automatically (requires Node.js):

```
npm install
npm run verify
```
