# SIHS Attendance System

A browser-based attendance project built to organize student attendance by school level and class. Teachers can open a class, mark students as present or absent, view attendance totals, and save the day's record in the browser.

## Overview

The application starts with a page for selecting a school level (S1–S6). Each level page provides links to individual classes. Selecting a class opens its attendance page, where the student list and attendance totals are displayed.

## Features

- **Level and class navigation:** Choose a level from S1 to S6, then select a class.
- **Attendance marking:** Use checkboxes to mark students as present or absent.
- **Live totals:** View the total number of students, present students, and absent students.
- **Date-based records:** Attendance is recorded against the current date.
- **Edit today's record:** Saving again for the same class and date updates the existing record.
- **Browser storage:** Attendance records are stored using the browser's `localStorage`.

## Built With

- HTML5
- CSS3
- JavaScript (ES modules)
- [Day.js](https://day.js.org/) for date formatting

## Project Structure

```text
Attendance-system/
├── Data/
│   ├── absent.js
│   └── students.js
├── scripts/
│   └── attendance.js
├── styles/
│   ├── attendance.css
│   ├── general.css
│   └── index.css
├── attendance.html
├── index.html
├── s1.html
├── s2.html
├── s3.html
├── s4.html
├── s5.html
└── s6.html
```

## Getting Started

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/keynngirinhuti-lab/Attendance-system.git
   ```

2. Open the project folder in your code editor.
3. Start the project with a local development server (for example, the **Live Server** extension in VS Code).
4. Open `index.html` through the local server in your browser.

A local server is recommended because the project uses JavaScript modules.

## How to Use

1. Open the home page.
2. Select a school level.
3. Select a class.
4. Check the students who are present. Students whose boxes are unchecked are counted as absent.
5. Review the attendance totals.
6. Select **Save Attendance** to save the record for the current date.

## Important Notes and Current Limitations

- Attendance is stored in the browser's `localStorage`. It is **not** saved to a shared online database, so records are not automatically synchronized between different devices or browsers.
- The student list is currently sample/project data. The repository's current `Data/students.js` contains a student list for S1A; other class pages are present, but complete student data for every class still needs to be added and tested.
- This is an educational project/prototype, not yet a production-ready school attendance platform. It does not currently provide user accounts, teacher permissions, cloud backups, or centralized reporting.
- The date library is imported from an external URL, so an internet connection is needed for that dependency to load.

## Possible Next Improvements

- Add and verify student records for every class.
- Add teacher authentication and role-based access.
- Move attendance records to a secure database with backups.
- Add attendance history, search, and downloadable reports.
- Improve validation and feedback after saving.

## Author

**Keyn Ngirinshuti**

GitHub: [@keynngirinhuti-lab](https://github.com/keynngirinhuti-lab)

---

This project was built as a practical exercise in creating a web application with HTML, CSS, and JavaScript.
