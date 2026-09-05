import { students } from "../Data/students.js";

import {
    addToAttendance,
    getTodayAttendance
} from "../Data/attendance.js";

const listContainer = document.querySelector('.js-list-container');
const saveButton = document.querySelector('.js-save');
const totalContainer = document.querySelector('.js-total');


function getClassData() {
    return students.find(
        studentList => studentList.class === "s1A"
    );
}


function renderStudentList() {
    let studentHtml = '';

    students.forEach(studentList => {
        if (studentList.class === "s1A") {

            studentList.listOfStudents.forEach(student => {

                studentHtml += `
                    <div>
                        <input 
                            type="checkbox"
                            ${student.isPresent ? 'checked' : ''}
                            id="${student.id}"
                            name="${student.id}"
                            data-student-id="${student.id}"
                            data-class-name="${studentList.class}"
                        >

                        <label for="${student.id}">
                            ${student.name}
                        </label>
                    </div>
                `;

            });
        }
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
    const className = checkbox.dataset.className;

    const classData = students.find(
        studentList => studentList.class === className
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

