/**
 * A software company records daily employee attendance. 
 * Every attendance record stores the employee's ID, employee name, date, check-in time, check-out time, 
 * total working hours, and whether the employee was present on that day.
 * 
 * Task:
 * 1. Define a proper type for the attendance information.
 * 2. Implement a type that you defined on 3 attendance data.
 * 
 * display the attendance data using console.log.
 */


interface attendance{
    employeeName : String;
    ID : string | number;
    date : Date;
    checkIn : string;
    checkOut : string;
    totalWorkingHours : number;
    present : string;
}

const employee1: attendance = {
    employeeName: "Tom Evans",
    ID: "EMP001",
    date: new Date("2026-07-26"),
    checkIn: "08:00",
    checkOut: "17:00",
    totalWorkingHours: 9,
    present: "Present",
};

const employee2: attendance = {
    employeeName: "Andres Joshua Terran",
    ID: "EMP002",
    date: new Date("2026-07-26"),
    checkIn: "08:15",
    checkOut: "17:15",
    totalWorkingHours: 9,
    present: "Present",
};

const employee3: attendance = {
    employeeName: "Michael Olise",
    ID: "EMP003",
    date: new Date("2026-07-26"),
    checkIn: "-",
    checkOut: "-",
    totalWorkingHours: 0,
    present: "Absent",
};

console.log(employee1);
console.log(employee2);
console.log(employee3);