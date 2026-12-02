# Expense Tracker

A lightweight, dependency-free expense tracker built with vanilla HTML, CSS and JavaScript.

## Features
- Add and delete expenses, grouped by category
- Live summary: total, entry count, top spending category
- Filter by category
- Export to CSV
- Data persists in the browser (localStorage); dark mode via `prefers-color-scheme`
- XSS-safe rendering (uses `textContent`, never `innerHTML` for user input)

## Run
Open `index.html` in a browser, or host it free with GitHub Pages (Settings → Pages → main branch).

## What I'd add next
Monthly budgets, charts, and syncing to a backend (see the `task-api` project).
