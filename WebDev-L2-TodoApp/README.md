# TaskFlow — To-Do Web App

An interactive to-do list app for managing daily tasks with add, complete, edit, and delete functionality, organised into pending and completed lists.

![TaskFlow Screenshot](screenshots/image.png)

## Features

- Input field + **Add Task** button to create new tasks
- New tasks appear immediately in the **Pending Tasks** list
- **Mark Complete** toggle — completed tasks move to the Completed list (and can be undone)
- **Edit** button for inline text editing (Enter to save, Escape to cancel)
- **Delete** button to permanently remove a task from either list
- Task count indicators: "X pending" and "Y completed"
- Timestamps showing when each task was added and completed
- Persistence across page refreshes via `localStorage`
- Friendly empty-state messages when a list has no items
- Fully responsive layout

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — modern layout, gradients, transitions
- **JavaScript (Vanilla)** — DOM manipulation, event delegation, `localStorage`

## How to Run

Open `index.html` in any modern browser.

## File Structure

```
WebDev-L2-TodoApp/
├── index.html
├── style.css
├── script.js
├── screenshots/
└── README.md
```
