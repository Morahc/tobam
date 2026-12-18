# Tasks live in the browser, with no backend

Tobam is a single-person demo: anyone who opens the deployed site gets their own Board. We keep every Task in the browser's own storage instead of on a server, so there are no accounts, no database to host, and no way for one visitor to see or change another's Tasks. A shared backend would have needed sign-in to keep visitors apart, which is far more than a demo needs.

## Consequences

- A Board lives in one browser on one device, and clearing site data erases it.
- Assignees, comments and attachments were dropped, because each only makes sense with more than one person or with server-side storage.
- First-time visitors get sample Tasks so the Board isn't empty.
