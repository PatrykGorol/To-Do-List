// The logic and texts of the app. The layout and styles are in index.html.

const heading = document.getElementById('heading');
const navButton = document.getElementById('nav');
const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const message = document.getElementById('message');
const addButton = document.getElementById('add');
const onceDates = document.getElementById('once-dates');
const dailyDates = document.getElementById('daily-dates');
const dateInput = document.getElementById('date');
const startInput = document.getElementById('start-date');
const endInput = document.getElementById('end-date');
const settings = document.getElementById('settings');
const settingsButton = document.getElementById('open-settings');
const exportButton = document.getElementById('export');
const importButton = document.getElementById('import');
const importFile = document.getElementById('import-file');
const languageInputs = document.querySelectorAll('input[name="language"]');
const status = document.getElementById('status');

// ----- Language -----
// Every text of the app is here, once per language. Both lists must have
// the same names. A part in braces, such as {date}, is filled in by t().

const TEXTS = {
  pl: {
    appTitle: 'Lista zadań',
    upcoming: 'Nadchodzące',
    upcomingCount: 'Nadchodzące ({count})',
    settings: 'Ustawienia',
    editTask: 'Edycja zadania',
    back: '‹ Wróć',
    newTask: 'Nowe zadanie',
    add: 'Dodaj',
    save: 'Zapisz',
    once: 'Jednorazowe',
    daily: 'Codzienne',
    date: 'Data (opcjonalnie)',
    from: 'Od (opcjonalnie)',
    until: 'Do (opcjonalnie)',
    done: 'Ukończone',
    scheduled: 'Zaplanowane',
    ended: 'Zakończone',
    everyDay: 'Codziennie',
    everyDayUntil: 'Codziennie do {end}',
    everyDayFrom: 'Codziennie od {start}',
    everyDayFromUntil: 'Codziennie od {start} do {end}',
    overdue: 'Zaległe, termin {date}',
    today: 'Dzisiaj',
    editLabel: 'Edytuj: {title}',
    delete: 'Usuń',
    confirmDelete: 'Usunąć zadanie „{title}”?',
    noTasks: 'Brak zadań',
    noUpcoming: 'Brak nadchodzących zadań',
    databaseError: 'Nie udało się odczytać lub zapisać zadań. Spróbuj ponownie.',
    titleMissing: 'Wpisz treść zadania.',
    endBeforeStart: 'Data końcowa nie może być wcześniejsza niż początkowa.',
    endPassed: 'Data końcowa już minęła.',
    saved: 'Zapisano.',
    savedScheduled: 'Zapisano. Zadanie pojawi się {date}.',
    savedEnded: 'Zapisano. Zadanie jest zakończone, znajdziesz je w „Nadchodzące”.',
    backup: 'Kopia zapasowa',
    backupHint: 'Eksport zapisuje wszystkie zadania do pliku. Import zastępuje wszystkie obecne zadania tymi z pliku.',
    export: 'Eksportuj',
    import: 'Importuj',
    exported: 'Plik {file} trafi do folderu Pobrane. Liczba zadań: {count}.',
    importInvalid: 'To nie jest poprawna kopia zapasowa tej aplikacji. Nic nie zostało zmienione.',
    confirmImport: 'Kopia (liczba zadań: {newCount}) zastąpi wszystkie obecne zadania (liczba zadań: {count}).\n\nTego nie można cofnąć. Kontynuować?',
    confirmImportDated: 'Kopia z dnia {date} (liczba zadań: {newCount}) zastąpi wszystkie obecne zadania (liczba zadań: {count}).\n\nTego nie można cofnąć. Kontynuować?',
    imported: 'Zaimportowano. Liczba zadań: {count}.',
    offlineReady: 'Gotowe do pracy offline',
    offlineUnsupported: 'Tryb offline jest niedostępny w tej przeglądarce',
    offlineFailed: 'Nie udało się włączyć trybu offline'
  },
  en: {
    appTitle: 'To-do list',
    upcoming: 'Upcoming',
    upcomingCount: 'Upcoming ({count})',
    settings: 'Settings',
    editTask: 'Edit task',
    back: '‹ Back',
    newTask: 'New task',
    add: 'Add',
    save: 'Save',
    once: 'One-time',
    daily: 'Daily',
    date: 'Date (optional)',
    from: 'From (optional)',
    until: 'Until (optional)',
    done: 'Completed',
    scheduled: 'Scheduled',
    ended: 'Ended',
    everyDay: 'Every day',
    everyDayUntil: 'Every day until {end}',
    everyDayFrom: 'Every day from {start}',
    everyDayFromUntil: 'Every day from {start} until {end}',
    overdue: 'Overdue, due {date}',
    today: 'Today',
    editLabel: 'Edit: {title}',
    delete: 'Delete',
    confirmDelete: 'Delete the task “{title}”?',
    noTasks: 'No tasks',
    noUpcoming: 'No upcoming tasks',
    databaseError: 'Your tasks could not be read or saved. Try again.',
    titleMissing: 'Enter the task text.',
    endBeforeStart: 'The end date cannot be before the start date.',
    endPassed: 'The end date has already passed.',
    saved: 'Saved.',
    savedScheduled: 'Saved. The task will appear on {date}.',
    savedEnded: 'Saved. The task has ended. You can find it in “Upcoming”.',
    backup: 'Backup',
    backupHint: 'Export saves all tasks to a file. Import replaces all current tasks with the ones from the file.',
    export: 'Export',
    import: 'Import',
    exported: 'The file {file} will be in your Downloads folder. Number of tasks: {count}.',
    importInvalid: 'This is not a valid backup of this app. Nothing was changed.',
    confirmImport: 'The backup (number of tasks: {newCount}) will replace all current tasks (number of tasks: {count}).\n\nThis cannot be undone. Continue?',
    confirmImportDated: 'The backup from {date} (number of tasks: {newCount}) will replace all current tasks (number of tasks: {count}).\n\nThis cannot be undone. Continue?',
    imported: 'Import finished. Number of tasks: {count}.',
    offlineReady: 'Ready to work offline',
    offlineUnsupported: 'Offline mode is not available in this browser',
    offlineFailed: 'Offline mode could not be turned on'
  }
};

// The choice is kept in localStorage, a small store for simple settings.
// It is separate from the tasks, so a backup does not change the language.
const LANGUAGE_KEY = 'lista-zadan-language';
// English, unless Polish was chosen earlier.
let language = localStorage.getItem(LANGUAGE_KEY) === 'pl' ? 'pl' : 'en';
let statusKey = '';  // the name of the text shown in the status line

// Returns a text in the current language, for example
// t('overdue', { date: '25.12.2026' }).
function t(name, values = {}) {
  return TEXTS[language][name].replace(/\{(\w+)\}/g, (match, key) => values[key]);
}

// Translates the texts that render() does not draw.
function translatePage() {
  document.documentElement.lang = language;
  document.title = t('appTitle');
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = t(element.dataset.text);
  });
  document.querySelectorAll('[data-placeholder]').forEach(element => {
    element.placeholder = t(element.dataset.placeholder);
  });
  status.textContent = statusKey && t(statusKey);
  languageInputs.forEach(radio => {
    radio.checked = radio.value === language;
  });
}

function showStatus(name) {
  statusKey = name;
  status.textContent = t(name);
}

languageInputs.forEach(radio => {
  radio.addEventListener('change', () => {
    language = radio.value;
    localStorage.setItem(LANGUAGE_KEY, language);
    translatePage();
    render();
    showMessage('');
  });
});

// ----- Database -----
// IndexedDB is a small database built into Chrome. It works offline and keeps
// its data after the app is closed or the phone restarts.

const DB_NAME = 'lista-zadan';
const DB_VERSION = 1;
const STORE = 'tasks';

// IndexedDB reports results through events. This turns a request into
// a promise, so the rest of the code can simply use "await".
function result(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

let dbPromise = null;

function openDatabase() {
  if (!dbPromise) {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    // Runs only the first time, when the database does not exist yet.
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: 'id' });
    };
    dbPromise = result(request);
    // After a failure, let the next action try to open it again.
    dbPromise.catch(() => { dbPromise = null; });
  }
  return dbPromise;
}

async function loadTasks() {
  const db = await openDatabase();
  return result(db.transaction(STORE).objectStore(STORE).getAll());
}

// Runs one change and waits until it is really written to storage.
// "strict" asks for the data to reach the disk before we continue.
async function change(action) {
  const db = await openDatabase();
  const tx = db.transaction(STORE, 'readwrite', { durability: 'strict' });
  const finished = new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onabort = () => reject(tx.error);
  });
  try {
    action(tx.objectStore(STORE));
  } catch (error) {
    // Undo everything, so a change is never saved only in part.
    tx.abort();
    await finished.catch(() => {});
    throw error;
  }
  await finished;
}

function saveTask(task) {
  return change(store => store.put(task));
}

function deleteTask(id) {
  return change(store => store.delete(id));
}

// Deletes one-time tasks completed before today and returns the others.
async function deleteExpired(allTasks) {
  const day = today();
  const expired = allTasks.filter(task => isExpired(task, day));
  if (expired.length) {
    try {
      await change(store => expired.forEach(task => store.delete(task.id)));
    } catch (error) {
      // Not urgent: they stay hidden, and the next redraw tries again.
      console.error(error);
    }
  }
  return allTasks.filter(task => !isExpired(task, day));
}

// Deletes everything and saves the new tasks as one change: if any part
// fails, the database keeps all the old tasks.
function replaceAllTasks(newTasks) {
  return change(store => {
    store.clear();
    newTasks.forEach(task => store.put(task));
  });
}

// ----- Dates -----
// A date is stored as text such as "2026-12-25". In this format, comparing
// text with < and > gives the same answer as comparing the dates.

// The day of a given moment on the phone's clock.
function dayOf(moment) {
  const month = String(moment.getMonth() + 1).padStart(2, '0');
  const day = String(moment.getDate()).padStart(2, '0');
  return `${moment.getFullYear()}-${month}-${day}`;
}

function today() {
  return dayOf(new Date());
}

// "2026-12-25" becomes "25.12.2026" in Polish and "25 Dec 2026" in English.
function formatDate(date) {
  if (language === 'en') {
    return new Date(`${date}T00:00`).toLocaleDateString('en-GB',
      { day: 'numeric', month: 'short', year: 'numeric' });
  }
  return date.split('-').reverse().join('.');
}

// ----- Task rules -----
// Each rule gets the current day, and nothing is copied or changed at
// midnight. The list for any day is simply worked out from the saved tasks.

function isDone(task, day) {
  // A daily task is done only if it was ticked today.
  if (task.type === 'daily') return task.completedOn === day;
  return task.completedOn !== null;
}

// A one-time task completed before today. It is no longer needed, so the app
// deletes it for good. Daily tasks are never deleted automatically.
function isExpired(task, day) {
  return task.type === 'once' && task.completedOn !== null && task.completedOn < day;
}

function isVisible(task, day) {
  if (task.type === 'daily') {
    return task.startDate <= day && (!task.endDate || day <= task.endDate);
  }
  // A completed one-time task stays until the end of the day it was ticked.
  if (task.completedOn) return !isExpired(task, day);
  return !task.date || task.date <= day;
}

function isOverdue(task, day) {
  return task.type === 'once' && !isDone(task, day)
    && task.date !== null && task.date < day;
}

// The first day a task is on the list, or null if it has no date.
function firstDay(task) {
  return task.type === 'daily' ? task.startDate : task.date;
}

// Hidden for now, because its first day is still ahead.
function isScheduled(task, day) {
  if (task.type === 'once' && isDone(task, day)) return false;
  return firstDay(task) !== null && firstDay(task) > day;
}

// A daily task whose end date has passed.
function isEnded(task, day) {
  return task.type === 'daily' && task.endDate !== null && task.endDate < day;
}

// Order of the groups: daily, before today, today, without a date.
function groupOf(task, day) {
  if (task.type === 'daily') return 0;
  if (!task.date) return 3;
  return task.date < day ? 1 : 2;
}

// Tasks to show on the given day, in the right order. All completed tasks go
// to the end of the list. Within each part, tasks are ordered by group, and
// older tasks come first.
function tasksFor(tasks, day) {
  return tasks
    .filter(task => isVisible(task, day))
    .sort((a, b) =>
      isDone(a, day) - isDone(b, day)
      || groupOf(a, day) - groupOf(b, day)
      || a.createdAt - b.createdAt);
}

// Tasks for the "Upcoming" screen: first the scheduled ones, the nearest
// at the top, then the ended ones, the most recent at the top.
function upcomingTasks(tasks, day) {
  const scheduled = tasks
    .filter(task => isScheduled(task, day))
    .sort((a, b) => firstDay(a).localeCompare(firstDay(b)) || a.createdAt - b.createdAt);
  const ended = tasks
    .filter(task => isEnded(task, day))
    .sort((a, b) => b.endDate.localeCompare(a.endDate) || a.createdAt - b.createdAt);
  return [...scheduled, ...ended];
}

// The section a task belongs to, as the name of its label in TEXTS.
function sectionOf(task, day) {
  if (isScheduled(task, day)) return 'scheduled';
  if (isEnded(task, day)) return 'ended';
  if (isDone(task, day)) return 'done';
  return task.type === 'daily' ? 'daily' : 'once';
}

// The small text under the title.
function describe(task, day) {
  if (task.type === 'daily') {
    const start = formatDate(task.startDate);
    const end = task.endDate && formatDate(task.endDate);
    if (isScheduled(task, day)) {
      return end ? t('everyDayFromUntil', { start, end }) : t('everyDayFrom', { start });
    }
    if (end) return t('everyDayUntil', { end });
    // An unfinished daily task is already under the "Daily" label.
    return isDone(task, day) ? t('everyDay') : '';
  }
  if (!task.date) return '';
  if (isOverdue(task, day)) return t('overdue', { date: formatDate(task.date) });
  return task.date === day ? t('today') : formatDate(task.date);
}

// ----- Screen -----

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
  message.hidden = !text;
}

// The app has four screens. The part of the address after "#" says which
// one is open, so the phone's back button works between them:
//   (nothing)      the list
//   #nadchodzace   scheduled and ended tasks
//   #edycja-<id>   editing one task
//   #ustawienia    settings, with the backup
const UPCOMING = '#nadchodzace';
const EDIT = '#edycja-';
const SETTINGS = '#ustawienia';

let tasks = [];      // everything saved, as last read from the database
let editing = null;  // the task being edited, or null
let notice = '';     // a message to show on the next screen
let shownDay = '';   // the day the screen was last drawn for

// Goes back to the previous screen, like the phone's back button.
function closeScreen() {
  // Blocked until the screen changes, so a double tap cannot go back twice.
  navButton.disabled = true;
  history.back();
}

// Called whenever the part after "#" changes.
function openScreen() {
  const wasEditing = editing !== null;
  editing = null;
  if (location.hash.startsWith(EDIT)) {
    const id = location.hash.slice(EDIT.length);
    editing = tasks.find(task => task.id === id) || null;
    if (!editing) {
      // The task no longer exists, so show the list instead.
      location.replace('#');
      return;
    }
    fillForm(editing);
  } else if (wasEditing) {
    clearForm();
  }
  navButton.disabled = false;
  addButton.disabled = false;
  render();
  showMessage(notice);
  notice = '';
  window.scrollTo(0, 0);
}

navButton.addEventListener('click', () => {
  if (location.hash.length > 1) {
    closeScreen();
  } else {
    location.hash = UPCOMING;
  }
});

settingsButton.addEventListener('click', () => {
  location.hash = SETTINGS;
});

window.addEventListener('hashchange', openScreen);

// Builds one row of the list.
function createRow(task, day, withCheckbox) {
  const done = isDone(task, day);
  const li = document.createElement('li');
  li.classList.toggle('done', withCheckbox && done);
  li.classList.toggle('overdue', isOverdue(task, day));

  if (withCheckbox) {
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = done;
    cb.setAttribute('aria-label', task.title);
    cb.addEventListener('change', () => {
      const completedOn = cb.checked ? today() : null;
      run(() => saveTask({ ...task, completedOn }));
    });
    li.append(cb);
  }

  const text = document.createElement('button');
  text.type = 'button';
  text.className = 'task';
  text.setAttribute('aria-label', t('editLabel', { title: task.title }));
  text.addEventListener('click', () => {
    location.hash = EDIT + task.id;
  });
  const title = document.createElement('span');
  title.className = 'title';
  title.textContent = task.title;
  const meta = document.createElement('span');
  meta.className = 'meta';
  meta.textContent = describe(task, day);
  meta.hidden = !meta.textContent;
  text.append(title, meta);

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'danger';
  del.textContent = t('delete');
  del.addEventListener('click', () => {
    if (confirm(t('confirmDelete', { title: task.title }))) {
      run(() => deleteTask(task.id));
    }
  });

  li.append(text, del);
  return li;
}

// Draws the open screen.
function render() {
  const day = today();
  const upcoming = location.hash === UPCOMING;
  const inSettings = location.hash === SETTINGS;
  shownDay = day;

  if (editing) {
    heading.textContent = t('editTask');
  } else if (inSettings) {
    heading.textContent = t('settings');
  } else {
    heading.textContent = t(upcoming ? 'upcoming' : 'appTitle');
  }
  if (editing || upcoming || inSettings) {
    navButton.textContent = t('back');
  } else {
    const count = tasks.filter(task => isScheduled(task, day)).length;
    navButton.textContent = count ? t('upcomingCount', { count }) : t('upcoming');
  }
  addButton.textContent = t(editing ? 'save' : 'add');
  form.hidden = upcoming || inSettings;
  settings.hidden = !inSettings;
  settingsButton.hidden = Boolean(editing) || upcoming || inSettings;

  list.innerHTML = '';
  empty.hidden = true;
  if (editing || inSettings) return;

  const visible = upcoming ? upcomingTasks(tasks, day) : tasksFor(tasks, day);
  let section = '';
  let ul = null;
  visible.forEach(task => {
    // The tasks are already in order, so a new label means a new section.
    // A section without tasks never appears.
    if (sectionOf(task, day) !== section) {
      section = sectionOf(task, day);
      const label = document.createElement('h2');
      label.textContent = t(section);
      ul = document.createElement('ul');
      list.append(label, ul);
    }
    ul.appendChild(createRow(task, day, !upcoming));
  });
  empty.textContent = t(upcoming ? 'noUpcoming' : 'noTasks');
  empty.hidden = visible.length > 0;
}

// Does a change, then redraws the screen from the database, so the screen
// always shows what is really saved. Returns false if something failed.
async function run(action) {
  let ok = true;
  try {
    await action();
  } catch (error) {
    console.error(error);
    ok = false;
  }
  try {
    tasks = await deleteExpired(await loadTasks());
    render();
  } catch (error) {
    console.error(error);
    ok = false;
  }
  showMessage(ok ? '' : t('databaseError'), true);
  return ok;
}

// ----- Form -----

function selectedType() {
  return form.elements.type.value;
}

// Show only the dates that belong to the selected type.
function updateDateFields() {
  const daily = selectedType() === 'daily';
  onceDates.hidden = daily;
  dailyDates.hidden = !daily;
}

form.addEventListener('change', updateDateFields);

function fillForm(task) {
  input.value = task.title;
  form.elements.type.value = task.type;
  dateInput.value = task.date || '';
  startInput.value = task.startDate || '';
  endInput.value = task.endDate || '';
  updateDateFields();
}

function clearForm() {
  form.reset();
  updateDateFields();
}

// Builds a task from the form. An empty date field gives an empty text.
function taskFromForm() {
  const daily = selectedType() === 'daily';
  const task = {
    id: editing ? editing.id : crypto.randomUUID(),
    title: input.value.trim(),
    type: selectedType(),
    date: daily ? null : dateInput.value || null,
    startDate: daily ? startInput.value || today() : null,
    endDate: daily ? endInput.value || null : null,
    completedOn: null,
    createdAt: editing ? editing.createdAt : Date.now()
  };
  // An edited task stays completed only if it was completed today and is not
  // moved to a future day. If you save an edit after midnight, the task
  // becomes unfinished instead of being deleted together with your changes.
  if (editing && editing.completedOn === today() && !isScheduled(task, today())) {
    task.completedOn = editing.completedOn;
  }
  return task;
}

// Returns the problem to show, or an empty text if the task is fine.
function findProblem(task) {
  if (!task.title) return t('titleMissing');
  if (task.endDate && task.endDate < task.startDate) {
    return t('endBeforeStart');
  }
  // Allowed when editing: it is a way to end a task without deleting it.
  if (!editing && isEnded(task, today())) return t('endPassed');
  return '';
}

// Says where to find a saved task that is not on the list today.
function savedMessage(task) {
  if (isScheduled(task, today())) {
    return t('savedScheduled', { date: formatDate(firstDay(task)) });
  }
  if (isEnded(task, today())) {
    return t('savedEnded');
  }
  return editing ? t('saved') : '';
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const task = taskFromForm();
  const problem = findProblem(task);
  if (problem) {
    showMessage(problem, true);
    return;
  }

  // Blocked while saving, so a double tap cannot save the task twice.
  addButton.disabled = true;
  const ok = await run(() => saveTask(task));
  if (!ok) {
    // The form stays filled in, so nothing is lost.
    addButton.disabled = false;
    return;
  }

  if (editing) {
    // The button is unblocked when the previous screen opens.
    notice = savedMessage(task);
    closeScreen();
    return;
  }
  addButton.disabled = false;
  clearForm();
  input.focus();
  showMessage(savedMessage(task));
});

// Chrome can restore the selected type after a refresh.
updateDateFields();

translatePage();

// Read the saved tasks when the app opens, then show the right screen.
run(() => {}).then(ok => {
  if (ok) openScreen();
});

// ----- Backup -----

const BACKUP_APP = 'lista-zadan';
const BACKUP_VERSION = 1;

exportButton.addEventListener('click', async () => {
  // Read the tasks again, so the file holds exactly what is saved.
  if (!await run(() => {})) return;
  const now = new Date();
  const backup = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: now.toISOString(),
    tasks
  };
  const time = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0');
  const fileName = `lista-zadan-${dayOf(now)}-${time}.json`;

  // A web page saves a file by "clicking" a link that points to its content.
  const content = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(content);
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  showMessage(t('exported', { file: fileName, count: tasks.length }));
});

// True for a real date such as "2026-12-25", false for "2026-02-31".
function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !isNaN(date) && date.toISOString().startsWith(value);
}

function isDateOrEmpty(value) {
  return value === null || isDate(value);
}

// Checks one task from a file and returns it with only the fields we know.
// Throws an error if anything is wrong.
function readTask(data) {
  const daily = data.type === 'daily';
  const task = {
    id: data.id,
    title: data.title,
    type: data.type,
    date: daily ? null : data.date ?? null,
    startDate: daily ? data.startDate : null,
    endDate: daily ? data.endDate ?? null : null,
    completedOn: data.completedOn ?? null,
    createdAt: data.createdAt
  };
  const valid = typeof task.id === 'string' && /^[\w-]+$/.test(task.id)
    && typeof task.title === 'string' && task.title.trim() !== ''
    && (daily || task.type === 'once')
    && isDateOrEmpty(task.date)
    && (!daily || isDate(task.startDate))
    && isDateOrEmpty(task.endDate)
    && (task.endDate === null || task.endDate >= task.startDate)
    && isDateOrEmpty(task.completedOn)
    && Number.isFinite(task.createdAt);
  if (!valid) throw new Error('Invalid task: ' + JSON.stringify(data));
  return task;
}

// Turns the text of a file into a list of tasks. One bad task rejects the
// whole file, so an import can never lose tasks without telling you.
function readBackup(text) {
  const backup = JSON.parse(text);
  if (backup.app !== BACKUP_APP || backup.version !== BACKUP_VERSION) {
    throw new Error('Not a backup of this app, or an unknown version');
  }
  const allTasks = backup.tasks.map(readTask);
  if (new Set(allTasks.map(task => task.id)).size !== allTasks.length) {
    throw new Error('Repeated task id');
  }
  // Skip old completed tasks, because the app would delete them anyway.
  const newTasks = allTasks.filter(task => !isExpired(task, today()));
  const exportedAt = new Date(backup.exportedAt);
  return { newTasks, day: isNaN(exportedAt) ? '' : formatDate(dayOf(exportedAt)) };
}

importButton.addEventListener('click', () => importFile.click());

importFile.addEventListener('change', async () => {
  const file = importFile.files[0];
  if (!file) return;
  showMessage('');

  let backup;
  try {
    backup = readBackup(await file.text());
  } catch (error) {
    console.error(error);
    showMessage(t('importInvalid'), true);
    return;
  } finally {
    // Lets you choose the same file again.
    importFile.value = '';
  }

  const { newTasks, day } = backup;
  const counts = { newCount: newTasks.length, count: tasks.length };
  const question = day
    ? t('confirmImportDated', { date: day, ...counts })
    : t('confirmImport', counts);
  if (!confirm(question)) return;
  if (await run(() => replaceAllTasks(newTasks))) {
    showMessage(t('imported', { count: newTasks.length }));
  }
});

// ----- New day -----

// Redraws the screen if the date has changed since it was last drawn.
// Text typed in the form is not touched.
function checkDay() {
  if (shownDay && shownDay !== today()) run(() => {});
}

// While the app is open, compare the dates every 10 seconds. One long timer
// set for midnight would be less reliable: it can be late if the phone
// sleeps, and it would miss a change of the clock or time zone.
setInterval(checkDay, 10000);

// Chrome pauses timers in the background, so also check right away when
// you return to the app or unlock the phone.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') checkDay();
});

// Ask Chrome not to erase the data when the phone runs low on space.
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(console.error);
}

// Offline support: sw.js stores a copy of the app files on the phone.
// The message shows when that copy is complete, so it is safe to go offline.
async function setUpOffline() {
  if (!('serviceWorker' in navigator)) {
    showStatus('offlineUnsupported');
    return;
  }
  try {
    await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    showStatus('offlineReady');
  } catch (error) {
    console.error(error);
    // Opened without internet after an earlier visit: the saved copy still works.
    showStatus(navigator.serviceWorker.controller ? 'offlineReady' : 'offlineFailed');
  }
}

setUpOffline();
