import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

let attendance = JSON.parse(localStorage.getItem('attendance')) || [];

export function addToAttendance(className, absentStudents) {

    const today = dayjs().format("YYYY-MM-DD");

    const existingRecord = attendance.find(record =>
        record.class === className &&
        record.date === today
    );

    if (existingRecord) {

        existingRecord.absentStudents = absentStudents;

    } else {

        attendance.push({
            class: className,
            date: today,
            absentStudents: absentStudents
        });

    }
     storeAttendance(attendance);

}
export function storeAttendance(attendance) {
    localStorage.setItem('attendance', JSON.stringify(attendance));
}
export function getTodayAttendance(className) {

    const today = dayjs().format("YYYY-MM-DD");

    return attendance.find(record =>
        record.class === className &&
        record.date === today
    );
}

