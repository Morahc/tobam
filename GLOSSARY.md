# Tobam

A single-person task board. Each Task is broken into Checklist items, and how far a Task has got through its checklist decides where it sits on the Board.

## Language

### The board

**Board**:
The one and only view that shows every Task, arranged in Columns. There is a single Board; there are no Projects.
_Avoid_: Project, workspace

**Task**:
A unit of work on the Board, with a name, an optional description, a due date and at least one Checklist item.
_Avoid_: Card, task item

**Checklist item**:
One step inside a Task, either done or not done; ticking it can be undone.
_Avoid_: Task item, subtask, progress item

**Progress**:
The share of a Task's Checklist items that are done.

**Column**:
One of the three stages a Task can be in. A Task's Column always follows from its Progress and is never set directly.
_Avoid_: Status, stage, lane

**To do**:
The Column for Tasks with no Checklist items done.

**In progress**:
The Column for Tasks with some, but not all, Checklist items done.

**Completed**:
The Column for Tasks with every Checklist item done.
_Avoid_: Done

### Due dates

**Overdue**:
A Task whose due date has passed and that is not Completed.
_Avoid_: Late, expired

**Due soon**:
A Task due within the next 3 days that is not Completed.
_Avoid_: Warning, upcoming
