# A Task's Column follows from its checklist

A Task has no status of its own: its Column (To do, In progress or Completed) is worked out from how many of its Checklist items are done. We chose this over a status the user sets directly, by dragging or from a menu, because the design leads with the progress bar, and a separate status could contradict it, such as a fully ticked Task sitting in To do.

## Consequences

- Every Task must have at least one Checklist item, or it could never reach Completed.
- There is no drag-and-drop between Columns, and "Add new task" only appears on To do.
- A Task someone has started but hasn't ticked anything on still shows in To do.
