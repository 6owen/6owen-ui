# 6owen-ui

## Git delivery shorthand

- `git cp` means stage the requested changes, commit them, push the working branch, and verify the remote branch contains the commit.
- `git cpm` means commit the requested changes, push the working branch, and merge it into `main`. Reuse an existing commit when the requested changes are already committed. Verify that `origin/main` contains the delivered commits before reporting completion.
- Stage only the files for the current task. Preserve unrelated local changes during delivery.
- When the user requests branch cleanup, verify that each branch's final commit is reachable from `origin/main` and that its worktree is clean before removing it.
