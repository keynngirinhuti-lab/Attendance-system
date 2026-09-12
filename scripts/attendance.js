import { students } from "../Data/students.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {
    addToAttendance,
    getTodayAttendance
} from "../Data/absent.js";

const listContainer = document.querySelector('.js-list-container');
const saveButton = document.querySelector('.js-save');
const totalContainer = document.querySelector('.js-total');
const container = document.querySelector('.js-container');
const backLink = document.querySelector('.back-link');
const dateParagraph = document.querySelector('.date');

const url = new URL(window.location.href);
const className = url.searchParams.get('class');
const level = className.substring(0, 2);
backLink.href = `${level}.html`;
backLink.textContent = `← Back to ${level.toUpperCase()}`;

dateParagraph.textContent = dayjs().format("MMMM D, YYYY");


function getClassData() {
    return students.find(
        studentList => studentList.class === className
    );
}


function renderStudentList() {
    let studentHtml = '';

    classData.listOfStudents.forEach(student => {

                studentHtml += `
                    <div>
                        <input 
                            type="checkbox"
                            ${student.isPresent ? 'checked' : ''}
                            id="${student.id}"
                            name="${student.id}"
                            data-student-id="${student.id}"
                            data-class-name="${classData.class}"
                        >

                        <label for="${student.id}">
                            ${student.name}
                        </label>
                    </div>
                `;

            });
    

    listContainer.innerHTML = studentHtml;
}


function updateTotals(classData) {
    const totalStudents = classData.listOfStudents.length;

    const totalPresent = classData.listOfStudents.filter(
        student => student.isPresent
    ).length;

    const totalAbsent = totalStudents - totalPresent;

    totalContainer.innerHTML = `
        <p>Total Students: ${totalStudents}</p>
        <p>Total Present: ${totalPresent}</p>
        <p>Total Absent: ${totalAbsent}</p>
    `;
}


// Get the class
const classData = getClassData();


// Load today's saved attendance
const todayAttendance = getTodayAttendance(classData.class);

if (todayAttendance) {

    classData.listOfStudents.forEach(student => {

        student.isPresent =
            !todayAttendance.absentStudents.includes(student.id);

    });

}


// Render the page
renderStudentList();
updateTotals(classData);


// Handle checkbox changes
listContainer.addEventListener('change', (event) => {

    if (event.target.type !== 'checkbox') {
        return;
    }

    const checkbox = event.target;

    const studentId = checkbox.dataset.studentId;
    const checkboxClassName = checkbox.dataset.className;

    const classData = students.find(
        studentList => studentList.class === checkboxClassName
    );

    const student = classData.listOfStudents.find(
        student => student.id === studentId
    );

    student.isPresent = checkbox.checked;

    updateTotals(classData);
});


// Save attendance
saveButton.addEventListener('click', () => {

    const classData = getClassData();

    const absentStudents = classData.listOfStudents
        .filter(student => !student.isPresent)
        .map(student => student.id);

    addToAttendance(classData.class, absentStudents);

    console.log("Attendance saved!");
});
