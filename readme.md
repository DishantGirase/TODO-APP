# Simple Todo App with LocalStorage

A clean, responsive, and persistent Todo Application built using vanilla **HTML5**, **CSS3 (Grid & Flexbox)**, and **JavaScript (ES6)**. This application saves your tasks locally, meaning your data won't disappear even if you refresh or close the browser tab.

---

## 🚀 Features

- **Task Persistence:** Saves, updates, and deletes tasks using the browser's `localStorage` API.
- **Structured Layout:** Built using modern CSS Grid configurations for consistent, aligned data columns.
- **Responsive Page Alignment:** The entire interface is neatly centered horizontally on the screen using CSS Flexbox.
- **Validation Guard:** Prevents adding blank tasks to your list.

---

## 🎨 Design & Layout Architecture

The application combines two powerful layout systems to keep UI controls organized:

### Page Centering (Flexbox)

The `<body>` functions as a flex container oriented vertically (`flex-direction: column`). This beautifully aligns the main title header and your grid forms perfectly down the center axis of any monitor resolution.

### Task Alignment Columns (CSS Grid)

The user inputs and the generated todo tasks share an identical `.grid-container` structure. It allocates explicitly sized layout spaces across 3 strict columns:

- **Column 1 (Task Text):** `200px` width
- **Column 2 (Target Date):** `150px` width
- **Column 3 (Action Button):** `100px` width
- **Column Spacing:** Kept perfectly aligned across dynamic rows with a uniform `50px` layout gap.

---

## 📂 Project Structure

```text
├── index.html       # Application HTML Markup & Structures
├── todo.css         # Page Styling, Flexbox, & Grid Configurations
└── todo.js          # Main Array Operations & LocalStorage Synchronization
```
