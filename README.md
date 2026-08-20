# 📝 To-Do Application

A simple To-Do application built as part of my JavaScript learning journey. The project focuses on using **JavaScript to manipulate the DOM, handle user interactions, manage data, and store tasks using browser Local Storage**.

> **Note:** The HTML and CSS structure for this project were provided as part of the course. I implemented the JavaScript functionality.

## Features

* Add new tasks
* Mark tasks as completed
* Delete tasks
* Persist tasks using `localStorage`
* Automatically restore saved tasks when the page is reopened
* Dynamically render tasks in the DOM

## Technologies Used

* **JavaScript**
* HTML *(provided as part of the course)*
* CSS *(provided as part of the course)*
* Browser Local Storage

## How It Works

### 1. Loading saved tasks

When the page loads, the application checks `localStorage` for previously saved tasks.

```javascript
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
```

If saved tasks exist, they are converted from JSON back into JavaScript objects and rendered on the page.

### 2. Adding a task

When the user clicks the **Add Task** button, the application:

1. Reads the text entered by the user.
2. Removes unnecessary whitespace.
3. Creates a new task object.
4. Assigns it a unique ID using `Date.now()`.
5. Adds the task to the `tasks` array.
6. Saves the updated array to `localStorage`.
7. Displays the task in the DOM.

Each task is stored in the following form:

```javascript
{
    id: Date.now(),
    text: taskText,
    completed: false
}
```

### 3. Completing a task

Clicking on a task toggles its `completed` state between `true` and `false`.

The `completed` CSS class is also toggled to visually indicate that the task has been completed.

### 4. Deleting a task

Each task has a delete button. When it is clicked, the corresponding task is removed from the `tasks` array using JavaScript's `filter()` method and is also removed from the DOM.

### 5. Saving data

Whenever a task is added, completed, or deleted, the updated task array is converted into JSON and stored in `localStorage`.

```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

This allows tasks to remain available even after refreshing or reopening the page.

## Key JavaScript Concepts Practiced

This project helped me practice:

* DOM selection and manipulation
* `addEventListener()`
* Event handling
* Arrow functions
* Arrays and objects
* `forEach()`
* `filter()`
* Template literals
* Conditional statements
* JSON parsing and stringification
* Browser `localStorage`
* Dynamic element creation with `createElement()`
* Managing application state

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open the HTML file in a web browser.
4. Start adding tasks.

No additional packages or dependencies are required.

## What I Learned

Through this project, I learned how JavaScript can be used to make a webpage interactive by connecting JavaScript logic with the DOM.

I also learned how browser `localStorage` can be used to persist application data and how JavaScript arrays and objects can be used to manage the state of an application.

## Possible Improvements

Some features that could be added in the future:

* Edit existing tasks
* Add task deadlines or priorities
* Add filters for completed and pending tasks
* Add a task counter
* Improve the user interface
* Add keyboard support for creating tasks
* Add a "Clear Completed Tasks" option

## Author

**Pritha Das**

B.Tech CSE Student | Gaya College of Engineering

---

*This project was created as part of my JavaScript learning journey.*
