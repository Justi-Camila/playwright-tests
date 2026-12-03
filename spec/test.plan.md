# TodoMVC Basic Operations Test Plan

## Application Overview

Validate core TodoMVC flows in a fresh browser state: creating, editing, completing, deleting, filtering, bulk completion, clearing completed todos, and basic validation behavior.

## Test Scenarios

### 1. Todo CRUD and filtering

**Seed:** `tests/seed.spec.ts`

#### 1.1. Create one or more todos

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Start from a fresh TodoMVC page with no existing todos.
    - expect: The title todos and the new-todo input are visible.
    - expect: No todo list or footer controls are displayed.
  2. Enter "Buy groceries" and press Enter.
    - expect: The todo "Buy groceries" appears.
    - expect: The input is cleared.
    - expect: The footer shows 1 item left.
  3. Enter "Call the dentist" and press Enter.
    - expect: The second todo appears below the first.
    - expect: The footer updates to 2 items left.

#### 1.2. Prevent blank todo creation

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Start from a fresh TodoMVC page.
    - expect: The todo list is empty.
  2. Enter only spaces and press Enter.
    - expect: No todo is created.
    - expect: The list and footer remain unchanged.
  3. Submit an empty input by pressing Enter.
    - expect: No todo is created.
    - expect: The existing list state is unchanged.

#### 1.3. Edit a todo and cancel editing

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create "Original task".
    - expect: The todo appears in the list.
  2. Double-click the todo label.
    - expect: An Edit textbox becomes active and contains "Original task".
  3. Replace the text with "Updated task" and press Enter.
    - expect: Edit mode closes.
    - expect: The todo is named "Updated task".
  4. Enter edit mode, change the text to "Temporary edit", and press Escape.
    - expect: Edit mode closes.
    - expect: The saved text remains "Updated task".
  5. Double-click the todo, clear all text, and press Enter.
    - expect: The blank-edited todo is removed.
    - expect: The remaining count and footer update correctly.

#### 1.4. Complete and reactivate one todo

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create "Task one" and "Task two".
    - expect: Both todos are active.
    - expect: The counter shows 2 items left.
  2. Check the toggle checkbox for "Task one".
    - expect: Task one is marked completed.
    - expect: The counter shows 1 item left.
    - expect: Clear completed becomes visible.
  3. Uncheck the toggle checkbox for "Task one".
    - expect: Task one is active again.
    - expect: The counter shows 2 items left.
    - expect: Clear completed is hidden.

#### 1.5. Mark all todos complete and active

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create "Task one" and "Task two".
    - expect: Both todos are active.
    - expect: The counter shows 2 items left.
  2. Click Mark all as complete.
    - expect: Both toggles are checked.
    - expect: The counter shows 0 items left.
    - expect: Clear completed is visible.
  3. Click Mark all as complete again.
    - expect: Both toggles are unchecked.
    - expect: The counter shows 2 items left.
    - expect: Clear completed is hidden.

#### 1.6. Filter todos by All, Active, and Completed

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create "Active task" and "Completed task", then complete "Completed task".
    - expect: One todo is active and one is completed.
    - expect: The counter shows 1 item left.
  2. Click Active.
    - expect: Only "Active task" is displayed.
    - expect: The Active filter is selected.
  3. Click Completed.
    - expect: Only "Completed task" is displayed.
    - expect: The Completed filter is selected.
  4. Click All.
    - expect: Both todos are displayed.
    - expect: The All filter is selected.

#### 1.7. Delete an individual todo

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create "Keep task" and "Delete task".
    - expect: Both todos are visible.
    - expect: The counter shows 2 items left.
  2. Hover over "Delete task" and click its delete control.
    - expect: Delete task is removed.
    - expect: Keep task remains.
    - expect: The counter updates to 1 item left.

#### 1.8. Clear all completed todos

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create "Completed one", "Completed two", and "Still active".
    - expect: All three todos are visible.
    - expect: The counter shows 3 items left.
  2. Complete Completed one and Completed two.
    - expect: Both completed todos are checked.
    - expect: The counter shows 1 item left.
    - expect: Clear completed is visible.
  3. Click Clear completed.
    - expect: Only Still active remains.
    - expect: The counter shows 1 item left.
    - expect: Clear completed is hidden.

#### 1.9. Verify counter grammar and empty state

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Start with no todos.
    - expect: No todo list or footer is shown.
  2. Create one todo, then create a second todo.
    - expect: The counter is 1 item left after the first todo.
    - expect: The counter is 2 items left after the second todo.
  3. Delete both todos.
    - expect: The list and footer return to empty state.
    - expect: No stale count or filter controls remain.

#### 1.10. Delete the final todo in the Completed filter

**File:** `tests/todo-basic.spec.ts`

**Steps:**
  1. Create two todos and complete one.
    - expect: One active and one completed todo exist.
  2. Open Completed and delete the only completed todo.
    - expect: The completed todo is removed.
    - expect: The Completed view is empty.
    - expect: All and Active remain accessible.
    - expect: The remaining todo appears under Active or All.
