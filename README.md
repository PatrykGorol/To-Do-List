# To-do list

A simple to-do list for an Android phone. It is a web app that installs from Chrome, works offline and keeps all tasks on the phone. There is no account, login or sync.

**Open the app:** https://patrykgorol.github.io/To-Do-List/

## Features

- **One-time tasks**, with an optional date. A task with a date appears on that day. If it isn't completed, it stays on the list, marked as overdue.
- **Daily tasks**, with optional start and end dates. They come back uncompleted every day, and missed days don't pile up.
- **A list in clear groups:** daily tasks first, then one-time tasks, then completed tasks at the end.
- **An "Upcoming" screen** for tasks that haven't started yet and daily tasks that have ended.
- **Editing:** tap a task's text to change it.
- **Automatic new day:** the list refreshes at midnight and when you return to the app.
- **Backup:** export all tasks to a JSON file and import them back.
- **English and Polish**, with English as the default.
- **Light and dark mode**, following the phone's setting.

Completed tasks stay crossed out until the end of the day. The next day, daily tasks start again and completed one-time tasks are deleted permanently.

The app has no reminders, categories, priorities or widgets.

## Install on Android

1. Open the app's address in Chrome.
2. Wait until "Ready to work offline" appears under the list.
3. Open Chrome's ⋮ menu, tap **Add to Home screen** (it may be called **Install app**) and choose **Install**.

The app is made for and tested in Chrome on Android. Other browsers have not been tested.

## Your data

- Tasks are stored only in Chrome on your device. The app doesn't send them anywhere, and it has no analytics or ads.
- **Clearing Chrome's site data deletes your tasks.** Export a backup regularly from **Settings** and keep a copy outside the phone.
- Importing a backup replaces all current tasks.
- Backup files are not encrypted, so anyone who has the file can read your tasks.

## How it works

The app uses plain HTML, CSS and JavaScript, with no frameworks, libraries or build step.

| File | Purpose |
|---|---|
| `index.html` | Layout, styles and security rules |
| `app.js` | The logic and all texts |
| `sw.js` | Service worker that keeps a copy of the app for offline use |
| `manifest.webmanifest` | Name, icons and colours used when the app is installed |
| `icon-*.png` | App icons |

- Tasks are saved in IndexedDB, a database built into the browser.
- Nothing is copied or created at midnight. The app works out the list for each day from the saved tasks and today's date.
- A Content Security Policy in `index.html` lets the browser run only code from the app's own address and blocks requests to other sites.
- When online, the app loads the newest version. If there is no answer within 3 seconds, it opens the saved copy.

To run it on a computer, open a terminal in the project folder, start `python3 -m http.server` and go to `http://localhost:8000`.

## AI involvement

This app was made by a person working with [Claude](https://claude.ai), an AI assistant by Anthropic. Claude wrote all of the code, including the first prototype.

**The project owner:**
- wrote the requirements and explored the idea with Claude in an early prototype
- made the product decisions, such as the list order, group labels, deletion rules and languages
- published each version on GitHub
- tested the app on an Android phone throughout development and decided when to move on

**Claude:**
- wrote the first HTML prototype
- proposed the technical approach, data model and step-by-step plan
- wrote the application code, building on the prototype
- created the icons and wrote the English and Polish texts
- ran automated tests in desktop Chrome for each version (the test scripts are not in this repository)
- wrote this README
