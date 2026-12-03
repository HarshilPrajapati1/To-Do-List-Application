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


## Project Structure

```text
todo-list-app/
│
├── public/
│
├── src/
│   ├── assets/
│   │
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
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── Tasks.jsx
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── utils/
│   │   └── taskHelpers.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## Installation and Setup

Follow these steps to run the Todo List App on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- Git

### 1. Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/HarshilPrajapati1/To-Do-List-Application.git
```

### 2. Navigate to the Project Folder

```bash
cd To-Do-List-Application/todo-list-app
```

### 3. Install Dependencies

Install all required project dependencies:

```bash
npm install
```

### 4. Start the Development Server

Run the following command:

```bash
npm run dev
```

### 5. Open the Application

After starting the development server, open your browser and visit:

```text
http://localhost:5173
```

The Todo List App will now be available in your browser.

## Data Storage

The application uses the browser's Local Storage to store task information. Tasks remain saved when the page is refreshed in the same browser.

## Responsive Design

The application layout is designed to work across different screen sizes, including desktop, tablet, and mobile devices.
