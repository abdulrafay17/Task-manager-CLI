# taskcli — Usage Reference

## Command Syntax

```
taskcli <command> <filename> [options]
```

Files are saved as `<filename>.json` in your current directory.

---

## All Commands at a Glance

| Command | Syntax | Description |
|---------|--------|-------------|
| `create` | `taskcli create <file> <title> [tasks...]` | Create a new task file |
| `read` | `taskcli read <file>` | Print all tasks in a file |
| `add` | `taskcli add <file> <title> [tasks...]` | Add a new task group |
| `add task` | `taskcli "add task" <file> <item> <id>` | Add an item to an existing group |
| `delete` | `taskcli delete <file>` | Delete the entire file |
| `delete task` | `taskcli "delete task" <file> <id>` | Remove a task group by ID |
| `donut` | `taskcli donut` | 🍩 Spin the donut |

---

## Examples

```bash
# Start fresh — create a file called "work" with title and two tasks
taskcli create work "Work Tasks" "Fix login bug" "Write unit tests"

# See everything in the file
taskcli read work

# Add another task group to the same file
taskcli add work "Meetings" "9am standup" "3pm sprint review"

# Add a single item to the task group with ID 1
taskcli "add task" work "Deploy hotfix" 1

# Remove the task group with ID 2
taskcli "delete task" work 2

# Wipe the file entirely
taskcli delete work

# Take a break
taskcli donut
```

---

## Tips

- **No `.json` extension needed** — it's added automatically.
- **Multi-word commands** (`add task`, `delete task`) must be **quoted** in your shell.
- **IDs are auto-incremented** — use `read` to find the ID of a task group before targeting it.
- **Task files live in your current directory** — run `taskcli` from the folder where you want to store them.
