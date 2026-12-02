# To-Do List Application

A simple and responsive To-Do List web application built using React.js. It helps users organize their daily tasks, manage priorities, track progress, and keep their task data saved in the browser.

## Features

Dashboard
Add Tasks
Edit Tasks
Delete Tasks
Task Status
Search
Filter
Sorting
Local Storage
Responsive Design

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- React Icons
- Vite
- Browser Local Storage

## Project Structure


todo-list-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── DashboardCards.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterBar.jsx
│   │   └── ConfirmDialog.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── Tasks.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   └── taskHelpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md

## Data Storage

The application uses the browser's Local Storage to store task information. Tasks remain saved when the page is refreshed in the same browser.

## Responsive Design

The application layout is designed to work across different screen sizes, including desktop, tablet, and mobile devices.